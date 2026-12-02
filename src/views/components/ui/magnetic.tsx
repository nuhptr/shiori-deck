import { type MotionValue, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import {
    type ComponentProps,
    createContext,
    type PointerEvent,
    type ReactNode,
    useContext,
    useEffect,
    useRef,
} from "react"

import { cn } from "@lib/utils"

interface Magnet {
    anchor: HTMLElement
    x: MotionValue<number>
    y: MotionValue<number>
    strength: number
    radius: number
    max: number
    group?: string
}

type Registry = Set<Magnet>

const FieldContext = createContext<Registry | null>(null)

const SPRING_CONFIG = { stiffness: 260, damping: 17, mass: 0.6 }

/**
 * Props for the `MagneticField` container sourced from `devl.dev/motion/magnetic`.
 */
export interface MagneticFieldProps extends ComponentProps<"div"> {
    readonly children: ReactNode
}

/**
 * Pointer-tracking magnetic container from `devl.dev` that coordinates spring attraction
 * across nested `Magnetic` elements while honoring `prefers-reduced-motion`.
 *
 * @param props - `MagneticFieldProps`.
 * @returns Container `div` tracking pointer proximity.
 */
export function MagneticField({
    children,
    className,
    onPointerMove,
    onPointerLeave,
    ...props
}: MagneticFieldProps) {
    const registry = useRef<Registry>(new Set()).current
    const reduce = useReducedMotion()

    const move = (event: PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event)
        if (reduce || event.pointerType !== "mouse") return
        const pulls: { m: Magnet; dx: number; dy: number; edge: number }[] = []
        const nearest = new Map<string, number>()

        for (const m of registry) {
            const r = m.anchor.getBoundingClientRect()
            const dx = event.clientX - (r.left + r.width / 2)
            const dy = event.clientY - (r.top + r.height / 2)
            const half = Math.min(r.width, r.height) / 2
            const wide = r.width >= r.height
            const along = Math.max(
                Math.abs(wide ? dx : dy) - (Math.max(r.width, r.height) / 2 - half),
                0,
            )
            const edge = Math.max(Math.hypot(along, wide ? dy : dx) - half, 0)
            pulls.push({ m, dx, dy, edge })
            if (m.group) nearest.set(m.group, Math.min(nearest.get(m.group) ?? Infinity, edge))
        }

        for (const { m, dx, dy, edge } of pulls) {
            const t =
                m.group && edge > (nearest.get(m.group) ?? 0) ? 1 : Math.min(edge / m.radius, 1)
            const pull = 1 - t * t * (3 - 2 * t)
            m.x.set(m.max * Math.tanh((dx * m.strength * pull) / m.max))
            m.y.set(m.max * Math.tanh((dy * m.strength * pull) / m.max))
        }
    }

    const leave = (event: PointerEvent<HTMLDivElement>) => {
        onPointerLeave?.(event)
        for (const m of registry) {
            m.x.set(0)
            m.y.set(0)
        }
    }

    return (
        <FieldContext.Provider value={registry}>
            <div className={className} onPointerLeave={leave} onPointerMove={move} {...props}>
                {children}
            </div>
        </FieldContext.Provider>
    )
}

/**
 * Props for an individual `Magnetic` target inside a `MagneticField`.
 */
export interface MagneticProps {
    readonly children: ReactNode
    readonly strength?: number
    readonly radius?: number
    readonly max?: number
    readonly group?: string
    readonly className?: string
}

/**
 * Spring-animated wrapper from `devl.dev` that subtly leans toward the pointer inside a `MagneticField`.
 *
 * @param props - `MagneticProps`.
 * @returns Animated inline-flex wrapper.
 */
export function Magnetic({
    children,
    strength = 0.35,
    radius = 72,
    max = 10,
    group,
    className,
}: MagneticProps) {
    const registry = useContext(FieldContext)
    const anchor = useRef<HTMLSpanElement>(null)
    const tx = useMotionValue(0)
    const ty = useMotionValue(0)
    const x = useSpring(tx, SPRING_CONFIG)
    const y = useSpring(ty, SPRING_CONFIG)

    useEffect(() => {
        const el = anchor.current
        if (!registry || !el) return
        const magnet: Magnet = { anchor: el, x: tx, y: ty, strength, radius, max, group }
        registry.add(magnet)
        return () => {
            registry.delete(magnet)
        }
    }, [registry, tx, ty, strength, radius, max, group])

    return (
        <span className={cn("inline-flex", className)} ref={anchor}>
            <motion.span className="inline-flex will-change-transform" style={{ x, y }}>
                {children}
            </motion.span>
        </span>
    )
}
