import type { AnimeItem, AnimePageResult, IAnimeRepository } from "@models/anime.model"

const ANILIST_ENDPOINT = "https://graphql.anilist.co"
const DEFAULT_PER_PAGE = 8

const POPULAR_ANIME_QUERY = `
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
`

interface AniListMediaNode {
    readonly id: number
    readonly title: {
        readonly romaji: string | null
        readonly english: string | null
    }
    readonly coverImage: {
        readonly large: string | null
        readonly extraLarge: string | null
    }
    readonly format: string | null
    readonly episodes: number | null
    readonly averageScore: number | null
}

interface AniListGraphQLResponse {
    readonly data?: {
        readonly Page?: {
            readonly pageInfo?: {
                readonly currentPage?: number
                readonly hasNextPage?: boolean
                readonly total?: number
            }
            readonly media?: readonly AniListMediaNode[]
        }
    }
    readonly errors?: readonly { readonly message: string }[]
}

const FORMAT_LABELS: Readonly<Record<string, string>> = {
    TV: "TV",
    TV_SHORT: "TV Short",
    MOVIE: "Movie",
    SPECIAL: "Special",
    OVA: "OVA",
    ONA: "ONA",
    MUSIC: "Music",
}

/**
 * Formats an AniList media format enum value into a human-readable label.
 *
 * @param rawFormat - Raw AniList `MediaFormat` enum string.
 * @returns Normalized display label.
 */
function formatMediaKind(rawFormat: string | null): string {
    if (!rawFormat) return "Anime"
    return FORMAT_LABELS[rawFormat] ?? rawFormat.replace(/_/g, " ")
}

/**
 * Maps an AniList media node to the immutable `AnimeItem` domain contract.
 *
 * @param media - Raw AniList GraphQL media node.
 * @returns Normalized `AnimeItem`.
 */
function mapMediaToAnimeItem(media: AniListMediaNode): AnimeItem {
    const title = media.title.english ?? media.title.romaji ?? "Untitled Anime"
    const coverImage = media.coverImage.extraLarge ?? media.coverImage.large ?? "/img_anime.png"
    const score = media.averageScore !== null ? (media.averageScore / 10).toFixed(1) : "N/A"

    return {
        id: media.id,
        title,
        coverImage,
        format: formatMediaKind(media.format),
        episodes: media.episodes,
        score,
    }
}

/**
 * Concrete `IAnimeRepository` backed by the official AniList GraphQL v2 API.
 */
export class AniListAnimeRepository implements IAnimeRepository {
    private readonly endpoint: string

    /**
     * Creates an AniList repository instance.
     *
     * @param endpoint - GraphQL endpoint URL (defaults to `https://graphql.anilist.co`).
     */
    constructor(endpoint: string = ANILIST_ENDPOINT) {
        this.endpoint = endpoint
    }

    /**
     * Fetches a page of popular anime sorted by popularity descending.
     *
     * @param page - 1-based page number.
     * @param perPage - Items per page (defaults to 8).
     * @returns Normalized `AnimePageResult`.
     */
    async fetchPopular(page: number, perPage: number = DEFAULT_PER_PAGE): Promise<AnimePageResult> {
        const safePage = Number.isInteger(page) && page > 0 ? page : 1
        const safePerPage =
            Number.isInteger(perPage) && perPage > 0 ? Math.min(perPage, 50) : DEFAULT_PER_PAGE

        const response = await fetch(this.endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                query: POPULAR_ANIME_QUERY,
                variables: { page: safePage, perPage: safePerPage },
            }),
        })

        if (!response.ok) {
            throw new Error(`AniList API request failed with HTTP ${response.status}`)
        }

        const payload = (await response.json()) as AniListGraphQLResponse

        if (payload.errors?.length) {
            throw new Error(`AniList GraphQL error: ${payload.errors[0].message}`)
        }

        const pageData = payload.data?.Page
        const mediaList = pageData?.media ?? []

        return {
            items: mediaList.map(mapMediaToAnimeItem),
            currentPage: pageData?.pageInfo?.currentPage ?? safePage,
            hasNextPage: pageData?.pageInfo?.hasNextPage ?? false,
            total: pageData?.pageInfo?.total ?? mediaList.length,
        }
    }
}

/**
 * Factory function creating a configured `IAnimeRepository` instance.
 *
 * @returns Default AniList anime repository.
 */
export function createAnimeRepository(): IAnimeRepository {
    return new AniListAnimeRepository()
}
