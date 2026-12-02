import type { FooterContent } from "@models/anime.model"
import { Magnetic, MagneticField } from "@views/components/ui/magnetic"

/**
 * Props for `FooterSection` injected from the composition root (ISP).
 */
export interface FooterSectionProps {
    readonly content: FooterContent
}

/**
 * Page footer preserving the original layout and colors while enhancing social icons
 * with subtle `devl.dev` magnetic pointer micro-interactions.
 *
 * @param props - `FooterSectionProps`.
 * @returns Site `<footer>` element.
 */
export function FooterSection({ content }: FooterSectionProps) {
    return (
        <footer className="flex flex-wrap items-center justify-between gap-2 bg-surface-elevated px-8 py-4 sm:px-16">
            <p className="text-base font-bold text-white">{content.copyright}</p>
            <img
                src={content.logoSrc}
                alt={content.logoAlt}
                width={47}
                height={44}
                className="object-contain"
            />
            <MagneticField className="flex items-center gap-6">
                {content.socials.map((social) => (
                    <Magnetic
                        key={social.id}
                        group="footer-socials"
                        strength={0.35}
                        radius={64}
                        max={8}
                    >
                        <img
                            src={social.iconSrc}
                            alt={social.alt}
                            width={19}
                            height={19}
                            className="object-contain"
                        />
                    </Magnetic>
                ))}
            </MagneticField>
        </footer>
    )
}
