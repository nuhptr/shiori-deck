import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router"
import type { ReactNode } from "react"

import { FOOTER_CONTENT, HERO_CONTENT } from "@models/site.data"
import appCss from "@styles/app.css?url"
import { FooterSection } from "@views/sections/FooterSection"
import { HeroSection } from "@views/sections/HeroSection"

/**
 * Root route shell configuring document metadata, DM Sans webfont, Tailwind CSS v4,
 * and the persistent Hero + Footer frame.
 */
export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { title: "Shiori Deck" },
            { name: "description", content: "Your favorite anime, all in one place." },
        ],
        links: [
            { rel: "icon", type: "image/svg+xml", href: "/ic_logo.svg" },
            { rel: "preconnect", href: "https://fonts.googleapis.com" },
            { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
            {
                rel: "stylesheet",
                href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap",
            },
            { rel: "stylesheet", href: appCss },
        ],
    }),
    component: RootLayout,
    shellComponent: RootDocument,
})

/**
 * HTML document shell rendered by TanStack Start SSR.
 *
 * @param props - Children injected by TanStack Router.
 * @returns Full HTML document markup.
 */
function RootDocument({ children }: { readonly children: ReactNode }) {
    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>
            <body>
                {children}
                <Scripts />
            </body>
        </html>
    )
}

/**
 * Persistent application shell framing the Hero banner, active route outlet, and Footer.
 *
 * @returns Application frame layout.
 */
function RootLayout() {
    return (
        <div className="mx-auto max-w-7xl bg-surface">
            <HeroSection content={HERO_CONTENT} />
            <Outlet />
            <FooterSection content={FOOTER_CONTENT} />
        </div>
    )
}
