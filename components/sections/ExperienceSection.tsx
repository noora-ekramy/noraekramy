"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap, Zap } from "lucide-react"
import { education, roles, skills } from "@/content/site"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal"
import GhostHeading from "@/components/motion/GhostHeading"
import { duration, ease, travel } from "@/lib/motion"

function TimelineRole({ role }: { role: (typeof roles)[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const active = useInView(ref, { once: true, margin: "0px 0px -25% 0px" })
  const reduced = useReducedMotion()

  return (
    <div ref={ref} className="relative md:pl-16">
      {/* Node on the rail. Brightens once the role reaches reading position. */}
      <motion.span
        aria-hidden
        className="absolute left-[26px] top-9 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 md:block"
        initial={{ scale: 0.6, borderColor: "rgb(71 85 105)", backgroundColor: "rgb(15 23 42)" }}
        animate={
          active
            ? { scale: 1, borderColor: "rgb(251 146 60)", backgroundColor: "rgb(251 146 60)" }
            : undefined
        }
        transition={{ duration: duration.base, ease: ease.out }}
      />
      <motion.div
        initial={{ opacity: 0, x: reduced ? 0 : travel.md }}
        animate={active ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: duration.base, ease: ease.out }}
      >
        <Card className="w-full bg-slate-800/50 border-slate-700/50 hover:border-orange-500/50 transition-all duration-500 hover:-translate-y-1 group">
          <CardContent className="p-6 md:p-8">
            <div className="flex items-start space-x-4 md:space-x-6">
              <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Briefcase className="h-6 w-6 md:h-8 md:w-8 text-orange-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 md:mb-4 gap-2">
                  <div className="min-w-0">
                    <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-white group-hover:text-orange-300 transition-colors leading-tight">
                      {role.title}
                    </h3>
                    <p className="text-blue-400 text-sm md:text-base lg:text-lg font-medium">{role.company}</p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-orange-500/20 text-orange-300 px-2 py-1 md:px-3 text-xs md:text-sm whitespace-nowrap self-start"
                  >
                    {role.period}
                  </Badge>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed text-sm md:text-base">{role.summary}</p>
                {role.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm md:text-base text-gray-400 list-disc pl-5">
                    {role.highlights.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  })
  const railScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="experience" className="py-20 md:py-32 relative">
      <GhostHeading>EXPERIENCE</GhostHeading>

      <div className="container px-4 md:px-6 mx-auto relative">
        <Stagger className="text-center space-y-4 md:space-y-6 mb-16 md:mb-20 max-w-4xl mx-auto">
          <StaggerItem>
            <Badge variant="outline" className="w-fit mx-auto border-orange-500/30 text-orange-300 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm">
              <Zap className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2" />
              Experience
            </Badge>
          </StaggerItem>
          <StaggerItem>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">Where I have built</h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-lg md:text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
              Roles and the systems behind them — co-founding Youtiva, independent AI work, and earlier research internship experience.
            </p>
          </StaggerItem>
        </Stagger>

        <div ref={timelineRef} className="relative max-w-5xl mx-auto mb-16">
          {/* Rail. Track sits behind; the coloured fill draws with scroll. */}
          <div aria-hidden className="absolute left-[26px] top-9 bottom-9 hidden w-px bg-slate-700/50 md:block">
            <motion.div
              style={reduced ? { scaleY: 1 } : { scaleY: railScale }}
              className="h-full w-full origin-top bg-gradient-to-b from-orange-400 via-amber-400 to-purple-500"
            />
          </div>

          <div className="space-y-6 md:space-y-8">
            {roles.map((role) => (
              <TimelineRole key={role.company} role={role} />
            ))}
          </div>
        </div>

        <Reveal className="max-w-5xl mx-auto mb-16">
          <Card className="bg-slate-800/50 border-slate-700/50 hover:border-purple-500/40 transition-all duration-500 hover:-translate-y-1 group">
            <CardContent className="p-6 md:p-8 flex items-start gap-4 md:gap-6">
              <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-xl md:rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                <GraduationCap className="h-6 w-6 md:h-8 md:w-8 text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-white">{education.degree}</h3>
                <p className="text-blue-400 text-base md:text-lg font-medium">{education.institution}</p>
                <p className="text-gray-400 mt-2 text-sm md:text-base">
                  {education.department} · {education.location} · {education.period}
                </p>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h3 className="text-center text-2xl font-semibold text-white mb-8">Technical stack</h3>
          </Reveal>
          <Stagger gap={0.12} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <StaggerItem key={group.group}>
                <Card className="h-full bg-slate-800/50 border-slate-700/50 hover:border-purple-500/40 transition-colors duration-500">
                  <CardContent className="p-5">
                    <p className="text-purple-300 text-sm font-medium mb-3">{group.group}</p>
                    {/* Chips animate individually rather than through a nested
                        Stagger, which would inherit variants from the group. */}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item, index) => (
                        <motion.span
                          key={item}
                          className="inline-block"
                          initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                          transition={{ duration: duration.fast, ease: ease.out, delay: index * 0.04 }}
                        >
                          <Badge
                            variant="outline"
                            className="border-blue-500/30 text-blue-300 text-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-blue-200 hover:bg-blue-500/10"
                          >
                            {item}
                          </Badge>
                        </motion.span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
