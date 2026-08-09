"use client"

import { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { duration, ease, inViewOnce, travel } from "@/lib/motion"
import { useMinWidth } from "@/components/motion/useIsCoarsePointer"

/** How far the earliest card shrinks per card stacked on top of it. */
const SCALE_STEP = 0.02
/** Vertical offset per card so the ones beneath stay visible as a lip. */
const LIP = 14
/** Scroll distance per card. The last gets less so the section does not end
 *  on a screen of empty space once the final card has settled. */
const CARD_TRACK = "56vh"
const LAST_TRACK = "38vh"

function StackCard({
  children,
  index,
  total,
  progress,
  stickyTop,
}: {
  children: React.ReactNode
  index: number
  total: number
  progress: MotionValue<number>
  stickyTop: string
}) {
  const isLast = index === total - 1
  // A card starts receding when the next one begins to cover it.
  const start = (index + 1) / total
  const finalScale = 1 - (total - 1 - index) * SCALE_STEP

  const scale = useTransform(progress, [start, 1], [1, finalScale], { clamp: true })
  // A scrim over the card, rather than opacity on the card itself. Fading the
  // whole card would make it translucent and let the text of the card beneath
  // read through the stack; a scrim dims the covered card and stays opaque.
  const scrim = useTransform(progress, [start, 1], [0, 0.72], { clamp: true })

  return (
    <div
      className="sticky"
      style={{
        top: `calc(${stickyTop} + ${index * LIP}px)`,
        height: isLast ? LAST_TRACK : CARD_TRACK,
      }}
    >
      <motion.div
        className="relative"
        style={isLast ? undefined : { scale, transformOrigin: "center top" }}
      >
        {children}
        {!isLast && (
          <motion.div
            aria-hidden
            style={{ opacity: scrim }}
            className="pointer-events-none absolute inset-0 rounded-lg bg-slate-950"
          />
        )}
      </motion.div>
    </div>
  )
}

/**
 * Its own component so `useScroll` runs for the first time with the container
 * ref already attached. Measuring against a ref that is only populated after a
 * later breakpoint check leaves scroll progress pinned at its end value.
 */
function StickyStack({
  items,
  stickyTop,
  className,
}: {
  items: React.ReactNode[]
  stickyTop: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })

  return (
    <div ref={ref} className={className}>
      {items.map((item, index) => (
        <StackCard
          key={index}
          index={index}
          total={items.length}
          progress={scrollYProgress}
          stickyTop={stickyTop}
        >
          {item}
        </StackCard>
      ))}
    </div>
  )
}

/**
 * Sticky stacking cards.
 *
 * Each card pins near the top of the viewport and the next one scrolls up over
 * it, so earlier cards scale back and dim while staying partially visible.
 * Depth is bound continuously to scroll progress rather than toggled by an
 * intersection observer.
 *
 * Falls back to an ordinary staggered column on small screens and with reduced
 * motion, where pinning would fight native scrolling.
 */
export default function StackCards({
  items,
  stickyTop = "20vh",
  className,
}: {
  items: React.ReactNode[]
  /** Any CSS length. Viewport units keep the pinned card centred on tall and
   *  short screens alike. */
  stickyTop?: string
  className?: string
}) {
  const reduced = useReducedMotion()
  const isDesktop = useMinWidth(768)

  if (!isDesktop || reduced) {
    return (
      <div className={className}>
        <div className="space-y-6">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: reduced ? 0 : travel.md }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewOnce}
              transition={{ duration: duration.base, ease: ease.out }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  return <StickyStack items={items} stickyTop={stickyTop} className={className} />
}
