"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

/**
 * Oversized clipped word behind a section header.
 *
 * Drifts horizontally with scroll to give the section a sense of parallax
 * depth. Used on four sections only — everywhere would make it wallpaper.
 */
export default function GhostHeading({
  children,
  from = -80,
  to = 80,
}: {
  children: string
  from?: number
  to?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], [from, to])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden select-none"
    >
      <motion.span
        style={reduced ? undefined : { x }}
        className="whitespace-nowrap text-[22vw] md:text-[16vw] font-bold leading-none tracking-tighter text-white/[0.025]"
      >
        {children}
      </motion.span>
    </div>
  )
}
