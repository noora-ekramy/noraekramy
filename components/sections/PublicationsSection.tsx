"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, ExternalLink, Award, Download } from "lucide-react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { publication } from "@/content/site"
import { Stagger, StaggerItem } from "@/components/motion/Reveal"
import GhostHeading from "@/components/motion/GhostHeading"
import { duration, ease, inViewOnce } from "@/lib/motion"

/**
 * Decorative only. A fixed hand-drawn path, not a plot of any recording — it
 * carries no data and is hidden from assistive technology.
 */
function DecorativeTrace() {
  const reduced = useReducedMotion()
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
      <svg
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        className={`absolute inset-y-0 left-0 h-full w-[200%] opacity-[0.07] ${reduced ? "" : "animate-trace-drift"}`}
      >
        <path
          d="M0 100 L60 100 L74 62 L88 138 L102 100 L180 100 L196 78 L210 122 L224 100 L320 100 L332 54 L346 146 L360 100 L440 100 L452 84 L466 116 L480 100 L560 100 L574 60 L588 140 L602 100 L600 100 L660 100 L674 62 L688 138 L702 100 L780 100 L796 78 L810 122 L824 100 L920 100 L932 54 L946 146 L960 100 L1040 100 L1052 84 L1066 116 L1080 100 L1200 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-purple-300"
        />
      </svg>
    </div>
  )
}

/**
 * Figures restated from `publication.results`, with their qualifiers kept.
 *
 * These animate into place rather than counting up. A rolling counter would
 * put a stream of numbers that are not the published result on screen, and
 * would leave a placeholder value in the DOM for screen readers until the
 * section is scrolled into view.
 */
const metrics = [
  { value: "98%", label: "Average accuracy, 5-fold CV", color: "text-purple-300" },
  { value: "0.95", label: "F1 score, 5-fold CV", color: "text-blue-300" },
]

export default function PublicationsSection() {
  return (
    <section id="publications" className="py-32 bg-gradient-to-br from-purple-900/20 to-slate-900/50 relative">
      <GhostHeading>RESEARCH</GhostHeading>

      <div className="container px-4 md:px-6 mx-auto relative">
        <Stagger className="text-center space-y-6 mb-20 max-w-4xl mx-auto">
          <StaggerItem>
            <Badge variant="outline" className="w-fit mx-auto border-purple-500/30 text-purple-300 px-4 py-2">
              <BookOpen className="w-4 h-4 mr-2" />
              Publications
            </Badge>
          </StaggerItem>
          <StaggerItem>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">Research &amp; Publications</h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
              Peer-reviewed work in brain-computer interfaces — stated carefully against the paper itself.
            </p>
          </StaggerItem>
        </Stagger>

        <div className="space-y-8 max-w-5xl mx-auto">
          <Card className="relative overflow-hidden bg-slate-800/50 border-slate-700/50 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-1">
            <DecorativeTrace />
            <CardContent className="relative p-8">
              <Stagger gap={0.09} className="flex items-start space-x-6">
                <StaggerItem className="flex-shrink-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center">
                    <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-10 lg:w-10 text-purple-400" />
                  </div>
                </StaggerItem>
                <div className="flex-1">
                  <StaggerItem>
                    <h3 className="text-2xl font-semibold text-white mb-3 hover:text-purple-400 transition-colors">
                      {publication.title}
                    </h3>
                  </StaggerItem>
                  <StaggerItem>
                    <p className="text-gray-300 mb-4 leading-relaxed">{publication.summary}</p>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="flex flex-wrap gap-4 mb-4">
                      {metrics.map((metric, index) => (
                        <motion.div
                          key={metric.label}
                          initial={{ opacity: 0, y: 14, scale: 0.96 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          viewport={inViewOnce}
                          transition={{ duration: duration.base, ease: ease.out, delay: 0.15 + index * 0.12 }}
                          className="rounded-xl border border-slate-700/60 bg-slate-900/40 px-4 py-3"
                        >
                          <p className={`text-2xl md:text-3xl font-bold ${metric.color}`}>{metric.value}</p>
                          <p className="text-xs text-gray-400 mt-1">{metric.label}</p>
                        </motion.div>
                      ))}
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <p className="text-gray-400 mb-3 leading-relaxed text-sm md:text-base">{publication.results}</p>
                  </StaggerItem>
                  <StaggerItem>
                    <p className="text-gray-500 mb-4 leading-relaxed text-sm border-l-2 border-purple-500/30 pl-4">
                      {publication.limitations}
                    </p>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="flex items-center flex-wrap gap-4 text-sm text-gray-400 mb-4">
                      <span>{publication.venue}</span>
                      <span>•</span>
                      <span>{publication.publisher}</span>
                      <span>•</span>
                      <Badge variant="secondary" className="bg-purple-500/20 text-purple-300">
                        <Award className="w-3 h-3 mr-1" />
                        Peer-reviewed
                      </Badge>
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="text-xs text-gray-500 mb-2">Authors: {publication.authors}</div>
                    <div className="text-xs text-gray-500 mb-4">DOI: {publication.doi}</div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="flex items-center flex-wrap gap-3">
                      <Button
                        asChild
                        size="sm"
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <a href={publication.pdfPath} target="_blank" rel="noopener noreferrer">
                          <Download className="w-4 h-4 mr-2" />
                          Download PDF
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="border-blue-500/50 bg-transparent text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <a href={publication.doiUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View DOI
                        </a>
                      </Button>
                      <Link
                        href="/projects/neurophone-bci"
                        className="inline-flex items-center text-sm text-purple-300 hover:text-purple-200 underline-offset-4 hover:underline"
                      >
                        Project details
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </StaggerItem>
                </div>
              </Stagger>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
