"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { duration, ease, inViewOnce, stagger as staggerTokens, travel } from "@/lib/motion"

type Direction = "up" | "down" | "left" | "right" | "none"

function offset(direction: Direction, distance: number) {
  switch (direction) {
    case "up":
      return { y: distance }
    case "down":
      return { y: -distance }
    case "left":
      return { x: distance }
    case "right":
      return { x: -distance }
    default:
      return {}
  }
}

/**
 * Entrance reveal on first scroll into view.
 *
 * Replaces the blanket CSS `animate-fade-in-up`, which ran on load regardless
 * of whether the element was on screen.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = travel.md,
  className,
  as = "div",
}: {
  children: React.ReactNode
  delay?: number
  direction?: Direction
  distance?: number
  className?: string
  as?: "div" | "section" | "li" | "article" | "span"
}) {
  const reduced = useReducedMotion()
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...(reduced ? {} : offset(direction, distance)) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={inViewOnce}
      transition={{ duration: duration.base, ease: ease.out, delay }}
    >
      {children}
    </Tag>
  )
}

const containerVariants: Variants = {
  hidden: {},
  visible: (gap: number) => ({
    transition: { staggerChildren: gap, delayChildren: 0.05 },
  }),
}

/**
 * Parent for staggered lists. Children must be `StaggerItem`.
 */
export function Stagger({
  children,
  gap = staggerTokens.base,
  className,
  as = "div",
}: {
  children: React.ReactNode
  gap?: number
  className?: string
  as?: "div" | "section" | "ul"
}) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={containerVariants}
      custom={gap}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({
  children,
  className,
  distance = travel.md,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  distance?: number
  as?: "div" | "li" | "article" | "span"
}) {
  const reduced = useReducedMotion()
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduced ? 0 : distance },
        visible: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.out } },
      }}
    >
      {children}
    </Tag>
  )
}
