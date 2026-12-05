import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import PageShell, { MoreLinks } from "@/components/PageShell"
import { pageMetadata } from "@/lib/seo"
import { caseStudies, getCaseStudy } from "@/content/work"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug)
  if (!study) return {}
  return pageMetadata({
    path: `/work/${study.slug}`,
    title: study.title,
    description: study.hook,
    article: {},
  })
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug)
  if (!study) notFound()
  const others = caseStudies.filter((s) => s.slug !== study.slug)

  return (
    <PageShell back={{ href: "/#projects", label: "All work" }}>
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

          <MoreLinks
            title="Other case studies"
            items={others.map((s) => ({ href: `/work/${s.slug}`, title: s.title, blurb: s.hook }))}
          />
        </div>
    </PageShell>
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
