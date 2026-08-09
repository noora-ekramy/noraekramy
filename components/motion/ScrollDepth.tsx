"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { depth, spring } from "@/lib/motion"

/**
 * The scroll "camera".
 *
 * An element approaches at 0.96 scale and reduced opacity, reaches full
 * presence as it crosses the middle of the viewport, then recedes as it
 * leaves — so later content reads as layering over earlier content rather
 * than following it.
 *
 * Driven by motion values, so scrolling never triggers a React render.
 */
export default function ScrollDepth({
  children,
  className,
  intensity = 1,
  recede = true,
}: {
  children: React.ReactNode
  className?: string
  /** 0 disables, 1 is the standard range, values above 1 exaggerate. */
  intensity?: number
  /** Set false for the last element on the page, which should not fade out. */
  recede?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const smooth = useSpring(scrollYProgress, spring.soft)

  const lerp = (from: number, to: number) => from + (to - from) * intensity

  const scale = useTransform(smooth, [0, 0.5, 1], [
    lerp(1, depth.scale[0]),
    1,
    recede ? lerp(1, depth.scale[2]) : 1,
  ])
  const opacity = useTransform(smooth, [0, 0.5, 1], [
    lerp(1, depth.opacity[0]),
    1,
    recede ? lerp(1, depth.opacity[2]) : 1,
  ])
  const y = useTransform(smooth, [0, 0.5, 1], [
    lerp(0, depth.y[0]),
    0,
    recede ? lerp(0, depth.y[2]) : 0,
  ])

  if (reduced || intensity === 0) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div ref={ref} className={className} style={{ scale, opacity, y, willChange: "transform, opacity" }}>
      {children}
    </motion.div>
  )
}
