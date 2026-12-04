"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, GitBranch, Github } from "lucide-react"
import { openSourceRepos, repoUrl, githubUser, type RepoStatus } from "@/content/opensource"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal"
import GhostHeading from "@/components/motion/GhostHeading"

const statusStyle: Record<RepoStatus, { label: string; className: string; dot: string }> = {
  released: {
    label: "Released",
    className: "border-emerald-500/40 text-emerald-300 bg-emerald-500/10",
    dot: "bg-emerald-400",
  },
  "in-progress": {
    label: "In progress",
    className: "border-cyan-500/40 text-cyan-300 bg-cyan-500/10",
    dot: "bg-cyan-400 animate-pulse",
  },
  planned: {
    label: "Planned",
    className: "border-slate-600 text-gray-400 bg-slate-800/60",
    dot: "bg-gray-500",
  },
}

export default function OpenSourceSection() {
  return (
    <section id="open-source" className="py-20 md:py-32 relative">
      <GhostHeading>CODE</GhostHeading>

      <div className="container px-4 md:px-6 mx-auto relative">
        <Stagger className="text-center space-y-4 md:space-y-6 mb-12 md:mb-16 max-w-4xl mx-auto">
          <StaggerItem>
            <Badge
              variant="outline"
              className="w-fit mx-auto border-cyan-500/30 text-cyan-300 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm"
            >
              <GitBranch className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2" />
              Open source
            </Badge>
          </StaggerItem>
          <StaggerItem>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Building in public
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-lg md:text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
              The systems above live in private client and company code. These are open,
              generic versions of the same ideas, each finished with measured results you can
              rerun yourself.
            </p>
          </StaggerItem>
        </Stagger>

        <ul className="flex flex-wrap justify-center gap-5 md:gap-6 max-w-7xl mx-auto">
          {openSourceRepos.map((repo, index) => {
            const status = statusStyle[repo.status]
            return (
              <li
                key={repo.name}
                className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <Reveal delay={(index % 3) * 0.06} className="h-full">
                  <a
                    href={repoUrl(repo.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full group"
                    aria-label={`${repo.name} on GitHub (${status.label})`}
                  >
                    <Card className="h-full bg-slate-800/50 border-slate-700/50 group-hover:border-cyan-500/50 group-hover:bg-slate-800/70 transition-colors duration-300">
                      <CardHeader className="p-5 md:p-6 space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${status.className}`}
                          >
                            <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                            {status.label}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-gray-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                        </div>
                        <CardTitle className="font-mono text-lg md:text-xl text-white group-hover:text-cyan-300 transition-colors">
                          {repo.name}
                        </CardTitle>
                        <CardDescription className="text-gray-300 leading-relaxed text-sm md:text-base">
                          {repo.summary}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-5 md:p-6 pt-0 space-y-4">
                        <p className="text-sm text-gray-400 leading-relaxed border-l-2 border-cyan-500/30 pl-3">
                          {repo.result ?? repo.proves}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {repo.topics.map((topic) => (
                            <Badge
                              key={topic}
                              variant="secondary"
                              className="bg-cyan-500/10 text-cyan-200 text-xs"
                            >
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal delay={0.1} className="mt-10 text-center">
          <a
            href={`https://github.com/${githubUser}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            <Github className="h-4 w-4" />
            Follow along on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  )
}
