import type { ComponentProps } from "react"

import { cn } from "@lib/utils"

/**
 * Supported visual variants for the `Badge` UI primitive (OCP extensible).
 */
export type BadgeVariant = "surface" | "accent"

/**
 * Props for the `Badge` primitive following the `devl.dev` / `coss ui` pattern.
 */
export interface BadgeProps extends ComponentProps<"span"> {
    readonly variant?: BadgeVariant
}

const VARIANT_CLASSES: Readonly<Record<BadgeVariant, string>> = {
    surface: "bg-surface-elevated text-white",
    accent: "bg-brand-to/20 text-brand-from",
}

/**
 * Reusable badge primitive for media formats and compact status tags.
 *
 * @param props - `BadgeProps` including optional `variant` and `className`.
 * @returns Styled badge `span`.
 */
export function Badge({ variant = "surface", className, ...props }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex shrink-0 items-center rounded-sm px-2 py-1 text-sm font-bold capitalize",
                VARIANT_CLASSES[variant],
                className,
            )}
            {...props}
        />
    )
}
