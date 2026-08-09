"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin } from "lucide-react"
import { site } from "@/content/site"
import { Stagger, StaggerItem } from "@/components/motion/Reveal"
import { duration, ease, spring } from "@/lib/motion"

/**
 * mailto must be a real <a href>, not a <button> nested inside Next Link.
 * Button asChild + Slot renders the anchor with button styles.
 */
export default function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  // Ambient light gathers toward the CTA as the section becomes the focus.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] })
  const progress = useSpring(scrollYProgress, spring.soft)
  const lightScale = useTransform(progress, [0, 1], [0.6, 1])
  const lightOpacity = useTransform(progress, [0, 1], [0, 0.55])
  const lightY = useTransform(progress, [0, 1], [80, 0])

  return (
    <section
      ref={ref}
      id="contact"
      className="py-20 md:py-32 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-blue-900/30" />

      <motion.div
        aria-hidden
        style={reduced ? { opacity: 0.35 } : { scale: lightScale, opacity: lightOpacity, y: lightY }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/25 blur-[120px]"
      />

      <div className="container px-4 md:px-6 text-center relative z-10 mx-auto">
        <Stagger gap={0.14} className="max-w-4xl mx-auto space-y-6 md:space-y-10">
          <StaggerItem>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Let&apos;s talk about applied AI
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed">
              I enjoy comparing notes on production AI systems, evaluation, document intelligence,
              retrieval, and reliable automation.
            </p>
          </StaggerItem>
          <StaggerItem>
            <motion.div
              initial={{ scale: reduced ? 1 : 0.96 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: duration.slow, ease: ease.out }}
              className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center"
            >
              <Button
                asChild
                size="lg"
                className="group w-full sm:w-auto text-base md:text-lg px-8 md:px-10 py-3 md:py-4 h-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                <a href={site.links.email}>
                  Get in touch
                  <Mail className="ml-2 h-4 w-4 md:h-5 md:w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                className="group w-full sm:w-auto text-base md:text-lg px-8 md:px-10 py-3 md:py-4 h-auto bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 border-2 border-cyan-500/50 hover:border-cyan-400/70 text-white shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  Connect on LinkedIn
                </a>
              </Button>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <p className="text-sm text-gray-500">
              <a
                href={site.links.email}
                className="text-gray-400 underline underline-offset-4 hover:text-white transition-colors"
              >
                {site.email}
              </a>
            </p>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
