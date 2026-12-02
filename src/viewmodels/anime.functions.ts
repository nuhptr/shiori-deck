import { createServerFn } from "@tanstack/react-start"

import type { AnimePageResult } from "@models/anime.model"
import { createAnimeRepository } from "@models/anilist.repository"

/**
 * Input contract for fetching a paginated anime catalog slice via TanStack Start server function.
 */
export interface FetchAnimePageInput {
    readonly page: number
    readonly perPage?: number
}

/**
 * Validates and normalizes incoming pagination parameters for `getPopularAnimePage`.
 *
 * @param input - Raw input received by the server function.
 * @returns Sanitized `FetchAnimePageInput`.
 */
function validatePaginationInput(input: FetchAnimePageInput): FetchAnimePageInput {
    const page = Number.isInteger(input?.page) && input.page > 0 ? input.page : 1
    const perPage =
        input?.perPage !== undefined && Number.isInteger(input.perPage) && input.perPage > 0
            ? Math.min(input.perPage, 50)
            : 8

    return { page, perPage }
}

/**
 * TanStack Start server function that fetches a page of popular anime from AniList.
 * Keeps upstream GraphQL calls server-side with typed input/output contracts.
 */
export const getPopularAnimePage = createServerFn({ method: "GET" })
    .validator(validatePaginationInput)
    .handler(async ({ data }): Promise<AnimePageResult> => {
        const repository = createAnimeRepository()
        return repository.fetchPopular(data.page, data.perPage)
    })
