"use client"

import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  ChevronDown,
  Zap,
  Database,
  Cpu,
  Network,
} from "lucide-react"
import { duration, ease, spring, travel } from "@/lib/motion"
import { useIsCoarsePointer } from "@/components/motion/useIsCoarsePointer"

// Custom Kaggle icon component since it's not in lucide-react
const KaggleIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.336"/>
  </svg>
)
import Image from "next/image"
import Link from "next/link"

/**
 * Load choreography. Each beat is a named delay so the sequence reads in one
 * place instead of being scattered across a dozen `delay-` classes.
 */
const beat = {
  badge: 0.15,
  name: 0.3,
  headline: 0.45,
  copy: 0.62,
  cta: 0.78,
  social: 0.92,
  photo: 0.35,
  orbit: 0.7,
  tiles: 0.95,
}

const rise: Variants = {
  hidden: { opacity: 0, y: travel.md },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.out, delay },
  }),
}

const socials = [
  { icon: Github, href: "https://github.com/noora-ekramy", color: "hover:text-purple-400", title: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/nora-ekramy-89b2681b4", color: "hover:text-blue-400", title: "LinkedIn" },
  { icon: KaggleIcon, href: "https://www.kaggle.com/noraekramy", color: "hover:text-cyan-400", title: "Kaggle" },
  { icon: Mail, href: "mailto:nora@youtiva.com", color: "hover:text-indigo-400", title: "Email" },
]

/** Floating capability tiles. Each drifts on its own loop so they never sync. */
const tiles = [
  {
    icon: Brain,
    className:
      "-top-6 md:-top-8 lg:-top-10 -right-6 md:-right-8 lg:-right-10 w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 bg-gradient-to-br from-purple-500/50 to-purple-600/50 border-purple-400/60 shadow-purple-500/40 rounded-2xl md:rounded-3xl",
    iconClass: "h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10 xl:h-12 xl:w-12 text-purple-100",
    drift: 10,
    period: 7,
    depth: 1,
  },
  {
    icon: Cpu,
    className:
      "-bottom-6 md:-bottom-8 lg:-bottom-10 -left-6 md:-left-8 lg:-left-10 w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 bg-gradient-to-br from-blue-500/50 to-blue-600/50 border-blue-400/60 shadow-blue-500/40 rounded-2xl md:rounded-3xl",
    iconClass: "h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10 xl:h-12 xl:w-12 text-blue-100",
    drift: -12,
    period: 9,
    depth: 1.4,
  },
  {
    icon: Network,
    className:
      "top-1/2 -right-8 md:-right-10 lg:-right-12 w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-cyan-500/40 to-cyan-600/40 border-cyan-400/50 shadow-cyan-500/30 rounded-xl md:rounded-2xl",
    iconClass: "h-4 w-4 md:h-6 md:w-6 lg:h-8 lg:w-8 text-cyan-200",
    drift: 8,
    period: 11,
    depth: 1.8,
  },
  {
    icon: Database,
    className:
      "top-1/4 -left-8 md:-left-10 lg:-left-12 w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-indigo-500/40 to-indigo-600/40 border-indigo-400/50 shadow-indigo-500/30 rounded-xl md:rounded-2xl",
    iconClass: "h-4 w-4 md:h-6 md:w-6 lg:h-8 lg:w-8 text-indigo-200",
    drift: -9,
    period: 8,
    depth: 1.6,
  },
  {
    icon: Zap,
    className:
      "bottom-1/4 -right-4 md:-right-6 lg:-right-8 w-6 h-6 md:w-10 md:h-10 lg:w-14 lg:h-14 bg-gradient-to-br from-violet-500/30 to-violet-600/30 border-violet-400/40 shadow-violet-500/20 rounded-lg md:rounded-xl",
    iconClass: "h-3 w-3 md:h-5 md:w-5 lg:h-7 lg:w-7 text-violet-200",
    drift: 7,
    period: 12,
    depth: 2.2,
  },
]

const particles = [
  { className: "top-1/4 right-1/4 w-2 h-2 md:w-3 md:h-3 lg:w-4 lg:h-4 bg-purple-400 shadow-lg shadow-purple-400/50", drift: -10, period: 6 },
  { className: "bottom-1/4 left-1/3 w-1.5 h-1.5 md:w-2 md:h-2 lg:w-3 lg:h-3 bg-blue-400 shadow-lg shadow-blue-400/50", drift: 8, period: 7.5 },
  { className: "top-3/4 right-1/3 w-1 h-1 md:w-1.5 md:h-1.5 lg:w-2 lg:h-2 bg-cyan-400 shadow-lg shadow-cyan-400/50", drift: -6, period: 9 },
  { className: "top-1/3 left-1/4 w-1.5 h-1.5 md:w-2 md:h-2 lg:w-2.5 lg:h-2.5 bg-indigo-400 shadow-lg shadow-indigo-400/50", drift: 9, period: 8 },
]

/**
 * A single orbiting tile. Split out so the pointer-depth hooks run once per
 * tile at the top level instead of inside a loop.
 */
function FloatingTile({
  tile,
  index,
  px,
  py,
  parallaxOn,
  reduced,
}: {
  tile: (typeof tiles)[number]
  index: number
  px: MotionValue<number>
  py: MotionValue<number>
  parallaxOn: boolean
  reduced: boolean
}) {
  const { icon: Icon, className, iconClass, drift, period, depth } = tile
  const x = useTransform(px, [-0.5, 0.5], [depth * 12, depth * -12])
  const y = useTransform(py, [-0.5, 0.5], [depth * 9, depth * -9])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: ease.out, delay: beat.tiles + index * 0.09 }}
      style={parallaxOn ? { x, y } : undefined}
      className={`absolute ${className} flex items-center justify-center backdrop-blur-md border shadow-2xl`}
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, drift, 0] }}
        transition={{ duration: period, ease: "easeInOut", repeat: Infinity }}
        className="flex items-center justify-center"
      >
        <Icon className={iconClass} />
      </motion.div>
    </motion.div>
  )
}

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const coarse = useIsCoarsePointer()
  const parallaxOn = !reduced && !coarse

  // Scroll hand-off: the hero settles back as the next section comes forward.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35])
  const heroLift = useTransform(scrollYProgress, [0, 1], [0, -40])

  // Pointer depth. Spring-damped, tiny range — presence, not cursor chasing.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const px = useSpring(pointerX, spring.pointer)
  const py = useSpring(pointerY, spring.pointer)

  const photoX = useTransform(px, [-0.5, 0.5], [-8, 8])
  const photoY = useTransform(py, [-0.5, 0.5], [-6, 6])
  const ringsX = useTransform(px, [-0.5, 0.5], [14, -14])
  const ringsY = useTransform(py, [-0.5, 0.5], [10, -10])
  const glowX = useTransform(px, [-0.5, 0.5], [-20, 20])
  const glowY = useTransform(py, [-0.5, 0.5], [-14, 14])

  return (
    <motion.section
      ref={ref}
      style={reduced ? undefined : { scale: heroScale, opacity: heroOpacity, y: heroLift }}
      onPointerMove={
        parallaxOn
          ? (event) => {
              const rect = ref.current?.getBoundingClientRect()
              if (!rect) return
              pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
              pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
            }
          : undefined
      }
      onPointerLeave={
        parallaxOn
          ? () => {
              pointerX.set(0)
              pointerY.set(0)
            }
          : undefined
      }
      className="relative py-20 md:py-32 lg:py-40 overflow-hidden origin-top"
    >
      {/* Dynamic gradient background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: ease.out }}
        className="absolute inset-0 bg-gradient-to-br from-purple-950/50 via-indigo-950/30 to-blue-950/50"
      />

      <div className="container px-4 md:px-6 relative z-10 mx-auto">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center justify-center max-w-7xl mx-auto">
          <div className="space-y-8 md:space-y-10 text-center lg:text-left">
            <div className="space-y-4 md:space-y-6">
              <motion.div variants={rise} custom={beat.badge} initial="hidden" animate="visible">
                <Badge
                  variant="secondary"
                  className="w-fit mx-auto lg:mx-0 bg-purple-500/20 text-purple-300 border-purple-500/30 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium hover:bg-purple-500/30 transition-colors cursor-default"
                >
                  <Zap className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2" />
                  Applied AI Engineer
                </Badge>
              </motion.div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight">
                <motion.span
                  variants={rise}
                  custom={beat.name}
                  initial="hidden"
                  animate="visible"
                  className="block text-white"
                >
                  Nora Ekramy
                </motion.span>
                <motion.span
                  variants={rise}
                  custom={beat.headline}
                  initial="hidden"
                  animate="visible"
                  className="block bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent animate-gradient"
                >
                  Building AI you can trust
                </motion.span>
              </h1>

              <motion.p
                variants={rise}
                custom={beat.copy}
                initial="hidden"
                animate="visible"
                className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-[600px] leading-relaxed mx-auto lg:mx-0"
              >
                I design and build production AI systems end to end — retrieval, structured extraction,
                evaluation, and human review where the cost of a wrong answer is high.
              </motion.p>
            </div>

            <motion.div
              variants={rise}
              custom={beat.cta}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start"
            >
              <a href="#projects">
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-base md:text-lg px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1 group"
                >
                  <span className="flex items-center justify-center">
                    View My Work
                    <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Button>
              </a>

              <a href="#blog">
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-base md:text-lg px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 border-2 border-slate-500/50 hover:border-slate-400/70 text-white shadow-xl shadow-slate-500/20 hover:shadow-slate-500/30 transition-all duration-300 hover:scale-105 hover:-translate-y-1 group"
                >
                  <span className="flex items-center justify-center">
                    Read Writing
                    <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Button>
              </a>
            </motion.div>

            {/* Enhanced Social Links */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07, delayChildren: beat.social } },
              }}
              className="flex items-center justify-center lg:justify-start space-x-4 md:space-x-6 pt-4"
            >
              {socials.map(({ icon: Icon, href, color, title }) => (
                <motion.div
                  key={title}
                  variants={{
                    hidden: { opacity: 0, y: travel.sm },
                    visible: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.out } },
                  }}
                  whileHover={{ y: -4, scale: 1.15 }}
                  transition={spring.soft}
                >
                  <Link
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className={`block text-gray-400 ${color} transition-colors duration-300`}
                    title={title}
                  >
                    <Icon className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Photo, rings and orbiting capability tiles */}
          <div className="relative flex justify-center mt-8 lg:mt-0">
            <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto">
              {/* Glow stack, furthest back, so it lags the pointer most */}
              <motion.div
                style={parallaxOn ? { x: glowX, y: glowY } : undefined}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, ease: ease.out, delay: 0.1 }}
                className="absolute inset-0"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/40 to-blue-500/40 rounded-full blur-3xl animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-indigo-600/30 rounded-full blur-2xl animate-pulse delay-1000" />
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/20 to-purple-600/20 rounded-full blur-xl animate-pulse delay-500" />
              </motion.div>

              {/* Three rings, three different periods, one reversed */}
              <motion.div
                style={parallaxOn ? { x: ringsX, y: ringsY } : undefined}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: ease.out, delay: beat.orbit }}
                className="absolute inset-0"
              >
                <motion.div
                  animate={reduced ? undefined : { rotate: 360 }}
                  transition={{ duration: 38, ease: "linear", repeat: Infinity }}
                  className="absolute inset-0 rounded-full border border-purple-500/30"
                />
                <motion.div
                  animate={reduced ? undefined : { rotate: -360 }}
                  transition={{ duration: 26, ease: "linear", repeat: Infinity }}
                  className="absolute inset-4 rounded-full border border-blue-500/30"
                />
                <motion.div
                  animate={reduced ? undefined : { rotate: 360 }}
                  transition={{ duration: 52, ease: "linear", repeat: Infinity }}
                  className="absolute inset-8 rounded-full border border-cyan-500/20"
                />
              </motion.div>

              {/* Main photo */}
              <motion.div
                style={parallaxOn ? { x: photoX, y: photoY } : undefined}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.1, ease: ease.out, delay: beat.photo }}
                className="relative z-20 group"
              >
                <div className="transition-transform duration-700 hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/25 via-blue-500/15 to-cyan-500/25 rounded-3xl mix-blend-overlay" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 via-transparent to-violet-500/20 rounded-3xl mix-blend-soft-light" />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400/30 to-blue-400/30 rounded-3xl blur-lg group-hover:blur-xl transition-all duration-500" />

                  <Image
                    src="/images/profile-enhanced.png"
                    alt="Nora Ekramy - AI Engineer"
                    width={500}
                    height={600}
                    className="w-full h-auto object-cover relative z-10 filter contrast-115 brightness-110 saturate-110 drop-shadow-2xl"
                    priority
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-blue-500/10 rounded-3xl z-20 pointer-events-none" />
                </div>
              </motion.div>

              {/* Capability tiles settle outward, then drift on their own loops */}
              {tiles.map((tile, index) => (
                <FloatingTile
                  key={index}
                  tile={tile}
                  index={index}
                  px={px}
                  py={py}
                  parallaxOn={parallaxOn}
                  reduced={Boolean(reduced)}
                />
              ))}

              {/* Particles, drifting rather than bouncing in step */}
              {particles.map((particle, index) => (
                <motion.span
                  key={`particle-${index}`}
                  aria-hidden
                  initial={{ opacity: 0 }}
                  animate={reduced ? { opacity: 1 } : { opacity: [0.4, 1, 0.4], y: [0, particle.drift, 0] }}
                  transition={{
                    duration: particle.period,
                    ease: "easeInOut",
                    repeat: reduced ? 0 : Infinity,
                    delay: index * 0.4,
                  }}
                  className={`absolute rounded-full ${particle.className}`}
                />
              ))}

              {/* Connecting energy lines */}
              <div className="absolute top-1/3 right-0 w-16 md:w-24 lg:w-32 h-px bg-gradient-to-r from-purple-400/60 to-transparent animate-pulse" />
              <div className="absolute bottom-1/3 left-0 w-16 md:w-24 lg:w-32 h-px bg-gradient-to-l from-blue-400/60 to-transparent animate-pulse delay-500" />
              <div className="absolute top-2/3 right-1/4 w-12 md:w-16 lg:w-20 h-px bg-gradient-to-r from-cyan-400/40 to-transparent rotate-45 animate-pulse delay-1000" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: duration.base }}
        className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
        >
          <ChevronDown className="h-6 w-6 md:h-8 md:w-8 text-white/60" />
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
