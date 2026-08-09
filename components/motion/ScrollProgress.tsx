"use client"

import { motion, useScroll, useSpring } from "framer-motion"

/**
 * Thin reading-progress rail. Rendered on the bottom edge of the header, so it
 * reads as part of the chrome rather than as an extra piece of UI.
 *
 * Not gated on reduced motion: this is information about position, not
 * decoration, and it moves only as fast as the user scrolls.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"
    />
  )
}
