import type { HeroContent } from "@models/anime.model"

/**
 * Props for `HeroSection` injected from the composition root (ISP).
 */
export interface HeroSectionProps {
    readonly content: HeroContent
}

/**
 * Top hero banner preserving the original backdrop, brand logo, gradient display title,
 * and featured anime artwork layout.
 *
 * @param props - `HeroSectionProps`.
 * @returns Hero `<header>` element.
 */
export function HeroSection({ content }: HeroSectionProps) {
    return (
        <header className="bg-hero flex w-full justify-center gap-0 bg-cover bg-center bg-no-repeat px-8 py-16 sm:gap-16 sm:p-16 max-lg:flex-col lg:items-center">
            <div className="flex flex-1 flex-col gap-10">
                <img
                    src={content.logoSrc}
                    alt={content.logoAlt}
                    width={101}
                    height={96}
                    className="object-contain"
                />
                <h1 className="text-5xl leading-[120%] font-bold text-white sm:text-6xl lg:max-w-lg">
                    {content.headingPrefix}
                    <span className="red-gradient">{content.headingHighlight}</span>
                    {content.headingSuffix}
                </h1>
            </div>
            <div className="relative flex h-[50vh] w-full justify-center lg:flex-1">
                <img
                    src={content.artworkSrc}
                    alt={content.artworkAlt}
                    className="h-full w-full object-contain"
                />
            </div>
        </header>
    )
}
