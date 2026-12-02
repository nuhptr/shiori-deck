import { createFileRoute } from "@tanstack/react-router"
import { useCallback } from "react"

import { getPopularAnimePage } from "@viewmodels/anime.functions"
import { AnimeGridSection } from "@views/sections/AnimeGridSection"

/**
 * Home route acting as a thin MVVM composition root:
 * loads page 1 on the server and injects the server function fetcher into `AnimeGridSection`.
 */
export const Route = createFileRoute("/")({
    loader: () => getPopularAnimePage({ data: { page: 1, perPage: 8 } }),
    component: HomePage,
})

/**
 * Thin page binder connecting TanStack Start loader data to `AnimeGridSection`.
 *
 * @returns Rendered catalog section.
 */
function HomePage() {
    const initialPage = Route.useLoaderData()

    const fetchNextPage = useCallback(
        (page: number) => getPopularAnimePage({ data: { page, perPage: 8 } }),
        [],
    )

    return <AnimeGridSection initialPage={initialPage} fetchPage={fetchNextPage} />
}
