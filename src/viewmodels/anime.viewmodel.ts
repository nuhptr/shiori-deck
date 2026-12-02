import { type RefObject, useCallback, useEffect, useRef, useState } from "react"

import type { AnimeItem, AnimePageResult } from "@models/anime.model"

/**
 * Asynchronous page loader abstraction injected into the catalog ViewModel (DIP).
 */
export type AnimePageFetcher = (page: number) => Promise<AnimePageResult>

/**
 * Reactive state and commands exposed to the AnimeGridSection View (ISP).
 */
export interface AnimeCatalogViewState {
    readonly items: readonly AnimeItem[]
    readonly hasNextPage: boolean
    readonly isLoading: boolean
    readonly error: string | null
    readonly sentinelRef: RefObject<HTMLDivElement | null>
    readonly loadNextPage: () => Promise<void>
}

/**
 * Pure presentation ViewModel encapsulating catalog pagination, deduplication,
 * and display formatting rules for Shiori Deck.
 */
export class AnimeCatalogViewModel {
    private readonly pageSize: number

    /**
     * Creates an `AnimeCatalogViewModel`.
     *
     * @param pageSize - Number of items per fetched batch (used for animation stagger).
     */
    constructor(pageSize: number = 8) {
        this.pageSize = pageSize
    }

    /**
     * Appends newly fetched items while preventing duplicate anime IDs across pages.
     *
     * @param existing - Currently rendered anime items.
     * @param incoming - Newly fetched batch of anime items.
     * @returns Deduplicated merged array.
     */
    mergePages(existing: readonly AnimeItem[], incoming: readonly AnimeItem[]): AnimeItem[] {
        const seen = new Set(existing.map((item) => item.id))
        const uniqueIncoming = incoming.filter((item) => !seen.has(item.id))

        return [...existing, ...uniqueIncoming]
    }

    /**
     * Formats an episode count for card display.
     *
     * @param episodes - Total episodes or `null` when airing/unknown.
     * @returns Display string.
     */
    formatEpisodes(episodes: number | null): string {
        return episodes !== null && episodes > 0 ? String(episodes) : "TBA"
    }

    /**
     * Calculates per-batch entrance animation delay in seconds so newly loaded pages
     * animate smoothly without accumulating multi-second delays.
     *
     * @param itemIndex - 0-based index of the item in the full catalog list.
     * @returns Delay in seconds.
     */
    getCardStaggerDelay(itemIndex: number): number {
        return (itemIndex % this.pageSize) * 0.12
    }
}

/**
 * Factory function creating a configured `AnimeCatalogViewModel`.
 *
 * @param pageSize - Batch size per page.
 * @returns New `AnimeCatalogViewModel` instance.
 */
export function createAnimeCatalogViewModel(pageSize: number = 8): AnimeCatalogViewModel {
    return new AnimeCatalogViewModel(pageSize)
}

/**
 * React hook binding `AnimeCatalogViewModel` to infinite scroll via native `IntersectionObserver`.
 *
 * @param initialPage - Server-rendered initial page of anime.
 * @param fetchPage - Injected async fetcher for subsequent pages (DIP).
 * @returns Narrow `AnimeCatalogViewState` consumed by `AnimeGridSection`.
 */
export function useAnimeCatalogViewModel(
    initialPage: AnimePageResult,
    fetchPage: AnimePageFetcher,
): AnimeCatalogViewState {
    const viewModelRef = useRef<AnimeCatalogViewModel>(createAnimeCatalogViewModel())
    const sentinelRef = useRef<HTMLDivElement | null>(null)
    const isFetchingRef = useRef<boolean>(false)

    const [items, setItems] = useState<readonly AnimeItem[]>(initialPage.items)
    const [currentPage, setCurrentPage] = useState<number>(initialPage.currentPage)
    const [hasNextPage, setHasNextPage] = useState<boolean>(initialPage.hasNextPage)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const loadNextPage = useCallback(async () => {
        if (isFetchingRef.current || !hasNextPage) return

        isFetchingRef.current = true
        setIsLoading(true)
        setError(null)

        try {
            const nextPageNumber = currentPage + 1
            const result = await fetchPage(nextPageNumber)

            setItems((prev) => viewModelRef.current.mergePages(prev, result.items))
            setCurrentPage(result.currentPage)
            setHasNextPage(result.hasNextPage)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load more anime.")
        } finally {
            isFetchingRef.current = false
            setIsLoading(false)
        }
    }, [currentPage, fetchPage, hasNextPage])

    useEffect(() => {
        const sentinel = sentinelRef.current
        if (!sentinel || !hasNextPage || error) return

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    void loadNextPage()
                }
            },
            { rootMargin: "200px" },
        )

        observer.observe(sentinel)
        return () => observer.disconnect()
    }, [error, hasNextPage, loadNextPage])

    return {
        items,
        hasNextPage,
        isLoading,
        error,
        sentinelRef,
        loadNextPage,
    }
}
