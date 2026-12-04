"use client"

import { Button } from "@/components/ui/button"
import { Brain, ArrowRight, Menu, X, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import ScrollProgress from "@/components/motion/ScrollProgress"
import { duration, ease } from "@/lib/motion"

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

// Custom ResearchGate icon component
const ResearchGateIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.586 0H4.414A4.414 4.414 0 0 0 0 4.414v15.172A4.414 4.414 0 0 0 4.414 24h15.172A4.414 4.414 0 0 0 24 19.586V4.414A4.414 4.414 0 0 0 19.586 0zM8 19a1 1 0 0 1-2 0v-5.5a1 1 0 0 1 2 0zm-.5-7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm9.5 7.5a1 1 0 0 1-2 0v-2.5c0-1.38-1.12-2.5-2.5-2.5s-2.5 1.12-2.5 2.5V19a1 1 0 0 1-2 0v-2.5c0-2.48 2.02-4.5 4.5-4.5s4.5 2.02 4.5 4.5z"/>
  </svg>
)

const navItems = ["About", "Projects", "Open Source", "Publications", "Experience", "Blog"]

/** Section id for a nav label: "Open Source" -> "open-source". */
const sectionId = (item: string) => item.toLowerCase().replace(/\s+/g, "-")

/**
 * Tracks which section is currently under the header, so the nav indicator can
 * follow the reader. One observer for all sections rather than a scroll
 * handler doing offset maths on every frame.
 */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return active
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const active = useActiveSection(navItems.map(sectionId))

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24)
  })

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-colors duration-500 ${
        scrolled
          ? "border-white/15 bg-slate-950/90 supports-[backdrop-filter]:bg-slate-950/80"
          : "border-white/5 bg-slate-950/40 supports-[backdrop-filter]:bg-slate-950/25"
      }`}
    >
      <ScrollProgress />
      <div className="container flex h-16 md:h-20 items-center justify-between px-4 md:px-6 mx-auto">
        <Link href="/" className="flex items-center space-x-2 md:space-x-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 group-hover:scale-110 transition-transform">
              <Brain className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 text-white" />
            </div>
          </div>
          <div>
            <span className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Nora Ekramy
            </span>
            <p className="text-xs text-gray-400 hidden sm:block">Applied AI Engineer</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => {
            const id = sectionId(item)
            const isActive = active === id
            return (
              // Plain anchor, not next/link: a hash href through the router
              // triggers a navigation that scrolls to the top before landing
              // on the section.
              <a
                key={item}
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors group ${
                  isActive ? "text-white" : "text-gray-300 hover:text-white"
                }`}
              >
                {/* Shared layoutId means the pill slides between links rather
                    than appearing and disappearing. */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item}</span>
                <span className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-purple-500 to-blue-500 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            )
          })}
        </nav>

        {/* Enhanced CTA Button and Social Links */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Social Links - Desktop Only */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="https://github.com/noora-ekramy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-all duration-300 hover:scale-125"
              title="GitHub"
            >
              <Github className="h-5 w-5" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/nora-ekramy-89b2681b4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-all duration-300 hover:scale-125"
              title="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link
              href="https://www.kaggle.com/noraekramy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-125"
              title="Kaggle"
            >
              <KaggleIcon className="h-5 w-5" />
            </Link>
            <Link
              href="mailto:nora@youtiva.com"
              className="text-gray-400 hover:text-indigo-400 transition-all duration-300 hover:scale-125"
              title="Email"
            >
              <Mail className="h-5 w-5" />
            </Link>
          </div>

          <Button
            asChild
            className="hidden sm:flex relative overflow-hidden bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-4 md:px-6 py-2 md:py-3 h-auto rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 text-sm md:text-base"
          >
            <a href="mailto:nora@youtiva.com">
              <span className="relative z-10 flex items-center">
                <span className="hidden md:inline">Contact Me</span>
                <span className="md:hidden">Contact</span>
                <ArrowRight className="ml-1 md:ml-2 h-3 w-3 md:h-4 md:w-4" />
              </span>
            </a>
          </Button>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence initial={false}>
      {isMenuOpen && (
        <motion.div
          key="mobile-nav"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: duration.fast, ease: ease.inOut }}
          className="md:hidden overflow-hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl"
        >
          <nav className="container px-4 py-4 space-y-3 mx-auto">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${sectionId(item)}`}
                className="block text-gray-300 hover:text-white transition-colors py-3 text-base font-medium border-b border-slate-800/50 last:border-b-0"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            
            {/* Mobile Contact Button */}
            <div className="pt-4">
              <Button
                asChild
                className="w-full h-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300"
              >
                <a href="mailto:nora@youtiva.com" onClick={() => setIsMenuOpen(false)}>
                  <span className="flex items-center justify-center">
                    Contact Me
                    <Mail className="ml-2 h-4 w-4" />
                  </span>
                </a>
              </Button>
            </div>
            
            {/* Mobile Social Links */}
            <div className="flex items-center justify-center space-x-6 pt-4 border-t border-white/10">
              <Link
                href="https://github.com/noora-ekramy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition-all duration-300"
                title="GitHub"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/nora-ekramy-89b2681b4"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-all duration-300"
                title="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link
                href="https://www.kaggle.com/noraekramy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-all duration-300"
                title="Kaggle"
              >
                <KaggleIcon className="h-6 w-6" />
              </Link>
              <Link
                href="mailto:nora@youtiva.com"
                className="text-gray-400 hover:text-indigo-400 transition-all duration-300"
                title="Email"
              >
                <Mail className="h-6 w-6" />
              </Link>
            </div>
          </nav>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  )
} 