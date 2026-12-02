# AniList GraphQL API Specification

Shiori Deck fetches popular anime catalog data from the official **AniList GraphQL v2 API** through a typed TanStack Start server function (`getPopularAnimePage`) backed by the `AniListAnimeRepository` (`src/models/anilist.repository.ts`).

---

## 1. Upstream Endpoint

| Property | Value |
| --- | --- |
| **Base URL** | `https://graphql.anilist.co` |
| **Method** | `POST` |
| **Protocol** | GraphQL over HTTPS |
| **Authentication** | None required for public `Media` catalog queries |
| **Headers** | `Content-Type: application/json`, `Accept: application/json` |
| **Rate Limit** | 90 requests / minute (dynamic under heavy load) |

---

## 2. GraphQL Query

```graphql
query PopularAnime($page: Int!, $perPage: Int!) {
  Page(page: $page, perPage: $perPage) {
    pageInfo {
      currentPage
      hasNextPage
      total
    }
    media(type: ANIME, sort: POPULARITY_DESC) {
      id
      title {
        romaji
        english
      }
      coverImage {
        large
        extraLarge
      }
      format
      episodes
      averageScore
    }
  }
}
```

### Variables

| Variable | Type | Required | Default | Constraints |
| --- | --- | --- | --- | --- |
| `page` | `Int!` | Yes | `1` | Positive integer (`>= 1`) |
| `perPage` | `Int!` | Yes | `8` | Positive integer (`1..50`) |

---

## 3. Upstream Response Example

```json
{
  "data": {
    "Page": {
      "pageInfo": {
        "currentPage": 1,
        "hasNextPage": true,
        "total": 5000
      },
      "media": [
        {
          "id": 16498,
          "title": {
            "romaji": "Shingeki no Kyojin",
            "english": "Attack on Titan"
          },
          "coverImage": {
            "large": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx16498-buvcRTBx4NSm.jpg",
            "extraLarge": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16498-buvcRTBx4NSm.jpg"
          },
          "format": "TV",
          "episodes": 25,
          "averageScore": 85
        }
      ]
    }
  }
}
```

---

## 4. Domain Model Mapping (`AnimeItem`)

Raw AniList nodes are mapped inside `AniListAnimeRepository` (`src/models/anilist.repository.ts`) into immutable `AnimeItem` entities (`src/models/anime.model.ts`) so Views and ViewModels stay completely decoupled from the upstream provider (DIP):

| Domain Field (`AnimeItem`) | Type | Transformation Rule |
| --- | --- | --- |
| `id` | `number` | `media.id` |
| `title` | `string` | `media.title.english ?? media.title.romaji ?? "Untitled Anime"` |
| `coverImage` | `string` | `media.coverImage.extraLarge ?? media.coverImage.large ?? "/img_anime.png"` |
| `format` | `string` | Normalized enum label (`TV`, `TV Short`, `Movie`, `Special`, `OVA`, `ONA`, `Music`, fallback `"Anime"`) |
| `episodes` | `number \| null` | `media.episodes` (formatted as `"TBA"` in `AnimeCatalogViewModel.formatEpisodes` when `null`) |
| `score` | `string` | `media.averageScore !== null ? (media.averageScore / 10).toFixed(1) : "N/A"` |

---

## 5. Internal Server Function Contract

Shiori Deck exposes the repository to the client through a TanStack Start server function in `src/viewmodels/anime.functions.ts`:

- **Function**: `getPopularAnimePage`
- **HTTP Method**: `GET`
- **Input Validator**: `validatePaginationInput({ page, perPage })`
  - Clamps invalid `page` to `1`
  - Clamps `perPage` to `1..50` (default `8`)
- **Return Type**: `Promise<AnimePageResult>`

```ts
interface AnimePageResult {
  readonly items: readonly AnimeItem[]
  readonly currentPage: number
  readonly hasNextPage: boolean
  readonly total: number
}
```

---

## 6. Error Handling

| Failure Mode | Handling Strategy |
| --- | --- |
| Non-2xx HTTP response (e.g., `429 Too Many Requests`, `5xx`) | `AniListAnimeRepository` throws `Error("AniList API request failed with HTTP <status>")`; `useAnimeCatalogViewModel` surfaces the message with a **Retry** button and pauses infinite scroll until retried. |
| GraphQL `errors` array in 200 payload | Throws `Error("AniList GraphQL error: <message>")` and triggers the same retryable UI state. |
| Missing optional fields (`title.english`, `episodes`, `averageScore`, `coverImage.extraLarge`) | Safely falls back to `romaji`, `null` (`"TBA"`), `"N/A"`, and `coverImage.large` / `"/img_anime.png"`. |
