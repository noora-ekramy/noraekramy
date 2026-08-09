/**
 * One motion language for the whole site.
 *
 * Components import timings from here rather than inventing their own, so a
 * hover on a nav link and a hover on a project card feel like the same object.
 */

export const ease = {
  /** Entrances and reveals. Fast start, long settle. */
  out: [0.16, 1, 0.3, 1],
  /** Two-way state changes. */
  inOut: [0.65, 0, 0.35, 1],
  /** Hovers and micro-interactions. */
  soft: [0.33, 1, 0.68, 1],
} as const

export const duration = {
  fast: 0.25,
  base: 0.6,
  slow: 0.9,
} as const

/** Travel distances in px. Halved on small screens by the components. */
export const travel = {
  sm: 8,
  md: 24,
  lg: 40,
} as const

export const stagger = {
  tight: 0.06,
  base: 0.1,
  loose: 0.16,
} as const

/** Springs for pointer-driven values, which must never feel snappy. */
export const spring = {
  pointer: { stiffness: 120, damping: 24, mass: 0.6 },
  soft: { stiffness: 180, damping: 30 },
} as const

/** Default `whileInView` viewport config: fire once, slightly before centre. */
export const inViewOnce = { once: true, margin: "0px 0px -12% 0px" } as const

/** The depth range used by the scroll "camera": approach, focus, recede. */
export const depth = {
  scale: [0.96, 1, 0.98],
  opacity: [0.55, 1, 0.7],
  y: [24, 0, -12],
} as const
