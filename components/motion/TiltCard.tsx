"use client"

import { useRef } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion"
import { spring } from "@/lib/motion"
import { useIsCoarsePointer } from "@/components/motion/useIsCoarsePointer"

/** Maximum rotation in degrees. Small on purpose — this is depth, not a flip. */
const MAX_TILT = 6

/**
 * Pointer-following perspective tilt for cards.
 *
 * Spring-damped so it trails the cursor slightly instead of tracking it
 * exactly, which is what stops it feeling like a gimmick. Disabled entirely on
 * touch devices and with reduced motion.
 */
export default function TiltCard({
  children,
  className,
  lift = 6,
}: {
  children: React.ReactNode
  className?: string
  /** How far the card rises on hover, in px. */
  lift?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const coarse = useIsCoarsePointer()

  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [MAX_TILT, -MAX_TILT]), spring.pointer)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-MAX_TILT, MAX_TILT]), spring.pointer)

  const interactive = !reduced && !coarse

  if (!interactive) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ perspective: 1200 }}
      onPointerMove={(event) => {
        const rect = ref.current?.getBoundingClientRect()
        if (!rect) return
        px.set((event.clientX - rect.left) / rect.width - 0.5)
        py.set((event.clientY - rect.top) / rect.height - 0.5)
      }}
      onPointerLeave={() => {
        px.set(0)
        py.set(0)
      }}
      whileHover={{ y: -lift }}
      transition={spring.soft}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="h-full">
        {children}
      </motion.div>
    </motion.div>
  )
}
