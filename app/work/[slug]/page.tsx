import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import BackgroundElements from "@/components/BackgroundElements"
import { caseStudies, getCaseStudy } from "@/content/work"

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getCaseStudy(params.slug)
  if (!study) return {}
  return { title: `${study.title} — Nora Ekramy`, description: study.summary }
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = getCaseStudy(params.slug)
  if (!study) notFound()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 overflow-x-hidden">
      <BackgroundElements />
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="container flex h-20 items-center justify-between px-4 md:px-6 mx-auto">
          <Link href="/#projects" className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Work</span>
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Nora Ekramy
          </div>
        </div>
      </header>

      <main className="relative container px-4 md:px-6 py-16 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <Badge variant="outline" className="border-purple-500/30 text-purple-300 px-4 py-2">
              {study.domain}
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">{study.title}</h1>
            <p className="text-xl text-gray-300 leading-relaxed">{study.summary}</p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {study.stack.map((tech) => (
                <Badge key={tech} variant="secondary" className="bg-purple-500/20 text-purple-300">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <Section title="Problem">
              {study.problem.map((p) => (
                <p key={p} className="text-gray-300 leading-relaxed mb-4 last:mb-0">
                  {p}
                </p>
              ))}
            </Section>

            <Section title="Constraints">
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {study.constraints.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="My role">
              {study.role.map((p) => (
                <p key={p} className="text-gray-300 leading-relaxed">
                  {p}
                </p>
              ))}
            </Section>

            <Section title="Architecture">
              {study.architecture.map((p) => (
                <p key={p} className="text-gray-300 leading-relaxed mb-4 last:mb-0">
                  {p}
                </p>
              ))}
            </Section>

            <Section title="Key decisions">
              <div className="space-y-6">
                {study.decisions.map((decision) => (
                  <div key={decision.title}>
                    <h3 className="text-lg font-semibold text-white mb-2">{decision.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{decision.body}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Result">
              {study.result.map((p) => (
                <p key={p} className="text-gray-300 leading-relaxed mb-4 last:mb-0">
                  {p}
                </p>
              ))}
            </Section>

            <Section title="What I learned">
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {study.learned.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </div>
      </main>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="bg-slate-800/50 border-slate-700/50 hover:border-purple-500/40 transition-colors">
      <CardContent className="p-6 md:p-8">
        <h2 className="text-xl md:text-2xl font-semibold text-white mb-4">{title}</h2>
        {children}
      </CardContent>
    </Card>
  )
}
