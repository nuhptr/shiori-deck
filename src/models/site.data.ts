import type { FooterContent, HeroContent } from "@models/anime.model"

/**
 * Concrete Hero section dataset for Shiori Deck.
 */
export const HERO_CONTENT: HeroContent = {
    logoSrc: "/ic_logo.svg",
    logoAlt: "Shiori Deck logo",
    headingPrefix: "Explore The ",
    headingHighlight: "Diverse Realms",
    headingSuffix: " of Olds Anime",
    artworkSrc: "/img_anime.png",
    artworkAlt: "Featured anime artwork",
}

/**
 * Concrete Footer section dataset for Shiori Deck.
 */
export const FOOTER_CONTENT: FooterContent = {
    copyright: "@2026 Shiori Deck",
    logoSrc: "/ic_logo.svg",
    logoAlt: "Shiori Deck logo",
    socials: [
        { id: "tiktok", iconSrc: "/ic_tiktok.svg", alt: "TikTok" },
        { id: "instagram", iconSrc: "/ic_instagram.svg", alt: "Instagram" },
        { id: "twitter", iconSrc: "/ic_twitter.svg", alt: "Twitter" },
    ],
}
