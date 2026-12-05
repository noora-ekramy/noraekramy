import { caseStudies, getCaseStudy } from "@/content/work"
import { ogCard, ogSize } from "@/lib/og"

export const alt = "Case study by Nora Ekramy"
export const size = ogSize
export const contentType = "image/png"

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug)
  return ogCard({ eyebrow: "Case study", title: study?.title ?? "Case study" })
}
