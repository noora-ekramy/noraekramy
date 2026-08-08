import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, Code, Bot, ArrowRight, FileSearch, Phone, Scale } from "lucide-react"
import Link from "next/link"
import { caseStudies } from "@/content/work"

const visuals = [
  {
    icon: Scale,
    gradient: "from-purple-500/20 to-blue-600/20",
    hoverBorder: "hover:border-purple-500/50",
    titleHover: "group-hover:text-purple-400",
    badge: "bg-purple-500/20 text-purple-300 hover:bg-purple-500/30",
    button: "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10",
    glow: "from-purple-500/10 to-blue-500/10",
  },
  {
    icon: FileSearch,
    gradient: "from-blue-500/20 to-cyan-600/20",
    hoverBorder: "hover:border-blue-500/50",
    titleHover: "group-hover:text-blue-400",
    badge: "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30",
    button: "text-blue-400 hover:text-blue-300 hover:bg-blue-500/10",
    glow: "from-blue-500/10 to-cyan-500/10",
  },
  {
    icon: Bot,
    gradient: "from-indigo-500/20 to-purple-600/20",
    hoverBorder: "hover:border-indigo-500/50",
    titleHover: "group-hover:text-indigo-400",
    badge: "bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30",
    button: "text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10",
    glow: "from-indigo-500/10 to-purple-500/10",
  },
  {
    icon: Phone,
    gradient: "from-cyan-500/20 to-purple-600/20",
    hoverBorder: "hover:border-cyan-500/50",
    titleHover: "group-hover:text-cyan-400",
    badge: "bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30",
    button: "text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10",
    glow: "from-cyan-500/10 to-purple-500/10",
  },
] as const

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center space-y-4 md:space-y-6 mb-16 md:mb-20 max-w-4xl mx-auto">
          <Badge variant="outline" className="w-fit mx-auto border-blue-500/30 text-blue-300 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm">
            <Code className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2" />
            Work
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">Selected systems</h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
            Production AI systems I designed and built — problem, constraints, architecture, and the decisions I would defend.
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2 max-w-7xl mx-auto justify-items-center">
          {caseStudies.map((study, index) => {
            const visual = visuals[index % visuals.length]
            const Icon = visual.icon
            return (
              <Link key={study.slug} href={`/work/${study.slug}`} className="w-full">
                <Card
                  className={`w-full h-full bg-slate-800/50 border-slate-700/50 group ${visual.hoverBorder} transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer overflow-hidden`}
                >
                  <CardHeader className="p-4 md:p-6">
                    <div
                      className={`w-full h-40 sm:h-44 md:h-48 lg:h-52 bg-gradient-to-br ${visual.gradient} rounded-xl mb-4 md:mb-6 flex items-center justify-center relative overflow-hidden group-hover:scale-110 transition-transform duration-500`}
                    >
                      <Icon className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 text-purple-300 z-10" />
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${visual.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                      />
                    </div>
                    <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">{study.domain}</p>
                    <CardTitle className={`text-white text-lg md:text-xl ${visual.titleHover} transition-colors`}>
                      {study.title}
                    </CardTitle>
                    <CardDescription className="text-gray-400 leading-relaxed text-sm md:text-base">
                      {study.hook}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 md:p-6 pt-0">
                    <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                      {study.stack.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="secondary" className={`${visual.badge} transition-colors text-xs`}>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex justify-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`${visual.button} w-full justify-center text-sm`}
                      >
                        Read case study
                        <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/projects/neurophone-bci">
            <Card className="inline-flex max-w-2xl bg-slate-800/40 border-slate-700/50 hover:border-purple-500/40 transition-all duration-300 hover:scale-[1.02]">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20">
                  <Brain className="h-6 w-6 text-purple-400" />
                </div>
                <div className="text-left">
                  <p className="text-white font-medium">Also: NEUROPHONE BCI research</p>
                  <p className="text-sm text-gray-400">Peer-reviewed brain-computer interface work at Graz BCI 2024</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 text-purple-400" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </section>
  )
}
