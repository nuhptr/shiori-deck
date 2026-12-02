import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Merges conditional Tailwind CSS class names safely using `clsx` and `tailwind-merge`.
 *
 * @param inputs - Class values, arrays, or conditional class objects.
 * @returns Deduplicated Tailwind class string.
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs))
}
