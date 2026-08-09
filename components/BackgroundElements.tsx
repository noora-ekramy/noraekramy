"use client"

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"

/**
 * Ambient light behind every section.
 *
 * Each orb drifts on its own fraction of page scroll progress, so the light
 * appears to travel with the reader and sections read as one continuous space
 * rather than stacked blocks. Transform only — the blur is static.
 */
const orbs = [
  { className: "top-1/4 left-1/4 w-96 h-96 bg-purple-600/10", travel: -140, drift: 60 },
  { className: "top-3/4 right-1/4 w-[32rem] h-[32rem] bg-blue-600/10", travel: 180, drift: -80 },
  { className: "top-1/2 left-1/2 w-80 h-80 bg-indigo-600/10", travel: -220, drift: 40 },
  { className: "bottom-1/4 left-1/3 w-64 h-64 bg-violet-600/10", travel: 120, drift: -50 },
]

function Orb({
  orb,
  progress,
}: {
  orb: (typeof orbs)[number]
  progress: ReturnType<typeof useSpring>
}) {
  const y = useTransform(progress, [0, 1], [0, orb.travel])
  const x = useTransform(progress, [0, 1], [0, orb.drift])

  return (
    <motion.div
      style={{ x, y }}
      className={`absolute rounded-full blur-3xl animate-pulse ${orb.className}`}
    />
  )
}

export default function BackgroundElements() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 30, restDelta: 0.001 })

  return (
    <>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {reduced
          ? orbs.map((orb, index) => (
              <div key={index} className={`absolute rounded-full blur-3xl ${orb.className}`} />
            ))
          : orbs.map((orb, index) => <Orb key={index} orb={orb} progress={progress} />)}

        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)
            `,
              backgroundSize: "50px 50px",
              animation: reduced ? undefined : "grid-move 20s linear infinite",
            }}
          />
        </div>
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }

        h1, h2, h3 {
          text-shadow: 0 0 30px rgba(147, 197, 253, 0.3);
        }
      `}</style>
    </>
  )
}
