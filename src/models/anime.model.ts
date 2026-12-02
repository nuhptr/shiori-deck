/**
 * Immutable domain entity representing a single anime title displayed in Shiori Deck.
 */
export interface AnimeItem {
    readonly id: number
    readonly title: string
    readonly coverImage: string
    readonly format: string
    readonly episodes: number | null
    readonly score: string
}

/**
 * Paginated response contract returned by anime data repositories.
 */
export interface AnimePageResult {
    readonly items: readonly AnimeItem[]
    readonly currentPage: number
    readonly hasNextPage: boolean
    readonly total: number
}

/**
 * Repository abstraction for fetching popular anime catalog pages (DIP).
 * Any concrete provider (AniList, Jikan, Shikimori, mock) can implement this contract.
 */
export interface IAnimeRepository {
    /**
     * Fetches a single page of popular anime titles.
     *
     * @param page - 1-based page number.
     * @param perPage - Number of items to retrieve per page.
     * @returns Normalized paginated anime result.
     */
    fetchPopular(page: number, perPage?: number): Promise<AnimePageResult>
}

/**
 * Immutable content contract for the Hero section.
 */
export interface HeroContent {
    readonly logoSrc: string
    readonly logoAlt: string
    readonly headingPrefix: string
    readonly headingHighlight: string
    readonly headingSuffix: string
    readonly artworkSrc: string
    readonly artworkAlt: string
}

/**
 * Immutable representation of a social icon entry in the footer.
 */
export interface SocialIconItem {
    readonly id: string
    readonly iconSrc: string
    readonly alt: string
}

/**
 * Immutable content contract for the Footer section.
 */
export interface FooterContent {
    readonly copyright: string
    readonly logoSrc: string
    readonly logoAlt: string
    readonly socials: readonly SocialIconItem[]
}
