"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, Code, Bot, ArrowRight, FileSearch, Phone, Scale } from "lucide-react"
import Link from "next/link"
import { caseStudies } from "@/content/work"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal"
import ScrollDepth from "@/components/motion/ScrollDepth"
import TiltCard from "@/components/motion/TiltCard"
import GhostHeading from "@/components/motion/GhostHeading"

const visuals = [
  {
    icon: Scale,
    gradient: "from-purple-500/20 to-blue-600/20",
    hoverBorder: "group-hover:border-purple-500/60",
    titleHover: "group-hover:text-purple-400",
    badge: "bg-purple-500/20 text-purple-300 group-hover:bg-purple-500/30",
    button: "text-purple-400 group-hover:text-purple-300",
    glow: "from-purple-500/10 to-blue-500/10",
    shadow: "group-hover:shadow-purple-500/20",
  },
  {
    icon: FileSearch,
    gradient: "from-blue-500/20 to-cyan-600/20",
    hoverBorder: "group-hover:border-blue-500/60",
    titleHover: "group-hover:text-blue-400",
    badge: "bg-blue-500/20 text-blue-300 group-hover:bg-blue-500/30",
    button: "text-blue-400 group-hover:text-blue-300",
    glow: "from-blue-500/10 to-cyan-500/10",
    shadow: "group-hover:shadow-blue-500/20",
  },
  {
    icon: Bot,
    gradient: "from-indigo-500/20 to-purple-600/20",
    hoverBorder: "group-hover:border-indigo-500/60",
    titleHover: "group-hover:text-indigo-400",
    badge: "bg-indigo-500/20 text-indigo-300 group-hover:bg-indigo-500/30",
    button: "text-indigo-400 group-hover:text-indigo-300",
    glow: "from-indigo-500/10 to-purple-500/10",
    shadow: "group-hover:shadow-indigo-500/20",
  },
  {
    icon: Phone,
    gradient: "from-cyan-500/20 to-purple-600/20",
    hoverBorder: "group-hover:border-cyan-500/60",
    titleHover: "group-hover:text-cyan-400",
    badge: "bg-cyan-500/20 text-cyan-300 group-hover:bg-cyan-500/30",
    button: "text-cyan-400 group-hover:text-cyan-300",
    glow: "from-cyan-500/10 to-purple-500/10",
    shadow: "group-hover:shadow-cyan-500/20",
  },
] as const

/** Faint blueprint grid that surfaces inside the icon panel on hover. */
const architectureGrid = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <GhostHeading>WORK</GhostHeading>

      <div className="container px-4 md:px-6 mx-auto relative">
        <Stagger className="text-center space-y-4 md:space-y-6 mb-16 md:mb-20 max-w-4xl mx-auto">
          <StaggerItem>
            <Badge variant="outline" className="w-fit mx-auto border-blue-500/30 text-blue-300 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm">
              <Code className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2" />
              Work
            </Badge>
          </StaggerItem>
          <StaggerItem>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">Selected systems</h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-lg md:text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
              Production AI systems I designed and built — problem, constraints, architecture, and the decisions I would defend.
            </p>
          </StaggerItem>
        </Stagger>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2 max-w-7xl mx-auto justify-items-center">
          {caseStudies.map((study, index) => {
            const visual = visuals[index % visuals.length]
            const Icon = visual.icon
            return (
              <ScrollDepth key={study.slug} className="w-full h-full" intensity={0.7}>
                <Reveal delay={(index % 2) * 0.08} className="h-full">
                  <TiltCard className="h-full">
                    <Link href={`/work/${study.slug}`} className="block h-full group">
                      <Card
                        className={`w-full h-full bg-slate-800/50 border-slate-700/50 ${visual.hoverBorder} ${visual.shadow} transition-[border-color,box-shadow,background-color] duration-500 group-hover:bg-slate-800/70 shadow-xl shadow-transparent cursor-pointer overflow-hidden`}
                      >
                        <CardHeader className="p-4 md:p-6">
                          <div
                            className={`w-full h-40 sm:h-44 md:h-48 lg:h-52 bg-gradient-to-br ${visual.gradient} rounded-xl mb-4 md:mb-6 flex items-center justify-center relative overflow-hidden`}
                          >
                            <div
                              aria-hidden
                              style={architectureGrid}
                              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                            />
                            <Icon className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 text-purple-300 z-10 transition-transform duration-500 group-hover:scale-110" />
                            <div
                              className={`absolute inset-0 bg-gradient-to-r ${visual.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                            />
                          </div>
                          <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">{study.domain}</p>
                          <CardTitle
                            className={`text-white text-lg md:text-xl ${visual.titleHover} transition-[color,transform] duration-300 group-hover:translate-x-0.5`}
                          >
                            {study.title}
                          </CardTitle>
                          <CardDescription className="text-gray-400 leading-relaxed text-sm md:text-base group-hover:text-gray-300 transition-colors duration-300">
                            {study.hook}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0">
                          <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                            {study.stack.slice(0, 4).map((tech, techIndex) => (
                              <Badge
                                key={tech}
                                variant="secondary"
                                className={`${visual.badge} text-xs transition-[transform,background-color] duration-300 group-hover:-translate-y-0.5`}
                                style={{ transitionDelay: `${techIndex * 30}ms` }}
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex justify-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              className={`${visual.button} w-full justify-center text-sm transition-colors`}
                            >
                              Read case study
                              <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </TiltCard>
                </Reveal>
              </ScrollDepth>
            )
          })}
        </div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <Link href="/projects/neurophone-bci" className="group inline-block">
            <Card className="inline-flex max-w-2xl bg-slate-800/40 border-slate-700/50 group-hover:border-purple-500/40 transition-all duration-300 group-hover:-translate-y-1">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 transition-transform duration-300 group-hover:scale-110">
                  <Brain className="h-6 w-6 text-purple-400" />
                </div>
                <div className="text-left">
                  <p className="text-white font-medium">Also: NEUROPHONE BCI research</p>
                  <p className="text-sm text-gray-400">Peer-reviewed brain-computer interface work at Graz BCI 2024</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 text-purple-400 transition-transform duration-300 group-hover:translate-x-1" />
              </CardContent>
            </Card>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
