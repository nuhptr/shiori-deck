import type { AnimePageResult } from "@models/anime.model"
import {
    type AnimePageFetcher,
    createAnimeCatalogViewModel,
    useAnimeCatalogViewModel,
} from "@viewmodels/anime.viewmodel"
import { AnimeCard } from "@views/components/AnimeCard"
import { BlurRise } from "@views/components/ui/blur-rise"

/**
 * Props for `AnimeGridSection` wired from the route composition root (ISP + DIP).
 */
export interface AnimeGridSectionProps {
    readonly initialPage: AnimePageResult
    readonly fetchPage: AnimePageFetcher
}

const formatter = createAnimeCatalogViewModel()

/**
 * Main catalog section displaying the "Explore Anime" grid with infinite scrolling
 * bound to `useAnimeCatalogViewModel`.
 *
 * @param props - `AnimeGridSectionProps`.
 * @returns Catalog `<main>` section.
 */
export function AnimeGridSection({ initialPage, fetchPage }: AnimeGridSectionProps) {
    const { items, hasNextPage, isLoading, error, sentinelRef, loadNextPage } =
        useAnimeCatalogViewModel(initialPage, fetchPage)

    return (
        <main className="flex flex-col gap-10 px-8 py-16 sm:p-16">
            <BlurRise as="h2" text="Explore Anime" className="text-3xl font-bold text-white" />

            <section
                aria-label="Popular anime catalog"
                className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            >
                {items.map((anime, index) => (
                    <AnimeCard
                        key={anime.id}
                        anime={anime}
                        episodesLabel={formatter.formatEpisodes(anime.episodes)}
                        staggerDelay={formatter.getCardStaggerDelay(index)}
                    />
                ))}
            </section>

            {error ? (
                <div className="flex flex-col items-center justify-center gap-3 py-4 text-center">
                    <p className="text-sm text-white/70">{error}</p>
                    <button
                        type="button"
                        onClick={() => void loadNextPage()}
                        className="rounded-sm bg-surface-elevated px-4 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90"
                    >
                        Retry
                    </button>
                </div>
            ) : hasNextPage ? (
                <section className="flex w-full items-center justify-center" aria-live="polite">
                    <div ref={sentinelRef}>
                        <img
                            src="/ic_spinner.svg"
                            alt={isLoading ? "Loading more anime" : "Scroll to load more anime"}
                            width={56}
                            height={56}
                            className="object-contain"
                        />
                    </div>
                </section>
            ) : null}
        </main>
    )
}
