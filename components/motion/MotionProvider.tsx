"use client"

import { MotionConfig } from "framer-motion"
import { duration, ease } from "@/lib/motion"

/**
 * Root motion context.
 *
 * `reducedMotion="user"` makes Framer strip transform and layout animations
 * for anyone with the OS setting on, while leaving opacity intact. That covers
 * every `motion` component in the tree without a per-component check; effects
 * that are not Framer animations (CSS orbits, pointer parallax, sticky stacks)
 * still guard themselves with `useReducedMotion`.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: duration.base, ease: ease.out }}
    >
      {children}
    </MotionConfig>
  )
}
