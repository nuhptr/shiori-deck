import { motion, type Variants } from "motion/react"

import type { AnimeItem } from "@models/anime.model"
import { Badge } from "@views/components/ui/badge"

/**
 * Narrow props slice for rendering a single anime card (ISP).
 */
export interface AnimeCardProps {
    readonly anime: AnimeItem
    readonly episodesLabel: string
    readonly staggerDelay: number
}

const CARD_VARIANTS: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
}

/**
 * Presentational card displaying an anime poster, title, format badge, episode count, and score.
 * Preserves the exact visual design while delegating formatting and animation timing to the ViewModel.
 *
 * @param props - `AnimeCardProps`.
 * @returns Animated anime card article.
 */
export function AnimeCard({ anime, episodesLabel, staggerDelay }: AnimeCardProps) {
    return (
        <motion.article
            variants={CARD_VARIANTS}
            initial="hidden"
            animate="visible"
            transition={{ delay: staggerDelay, ease: "easeInOut", duration: 0.5 }}
            className="relative w-full max-w-sm rounded"
        >
            <div className="relative h-[37vh] w-full">
                <img
                    src={anime.coverImage}
                    alt={anime.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-xl object-cover"
                />
            </div>
            <div className="flex flex-col gap-3 py-4">
                <div className="flex items-center justify-between gap-1">
                    <h3
                        className="line-clamp-1 w-full text-xl font-bold text-white"
                        title={anime.title}
                    >
                        {anime.title}
                    </h3>
                    <Badge>{anime.format}</Badge>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex flex-row items-center gap-2">
                        <img
                            src="/ic_episodes.svg"
                            alt="Episodes"
                            width={20}
                            height={20}
                            className="object-contain"
                        />
                        <p className="text-base font-bold text-white">{episodesLabel}</p>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                        <img
                            src="/ic_star.svg"
                            alt="Rating"
                            width={18}
                            height={18}
                            className="object-contain"
                        />
                        <p className="text-base font-bold text-accent-star">{anime.score}</p>
                    </div>
                </div>
            </div>
        </motion.article>
    )
}
