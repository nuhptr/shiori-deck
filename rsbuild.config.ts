import { defineConfig } from "@rsbuild/core"
import { pluginReact } from "@rsbuild/plugin-react"
import { pluginTailwindcss } from "@rsbuild/plugin-tailwindcss"
import { tanstackStart } from "@tanstack/react-start/plugin/rsbuild"

/**
 * Rsbuild (Rspack) configuration for Shiori Deck powered by TanStack Start and Tailwind CSS v4.
 */
export default defineConfig({
    server: {
        port: 3000,
    },
    tools: {
        cssLoader: {
            url: {
                filter: (url) => !url.startsWith("/"),
            },
        },
    },
    plugins: [pluginTailwindcss(), tanstackStart(), pluginReact()],
})
