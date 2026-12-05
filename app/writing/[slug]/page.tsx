import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import PageShell, { MoreLinks } from "@/components/PageShell"
import { pageMetadata } from "@/lib/seo"
import { getPost, posts, type Block } from "@/content/writing"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return pageMetadata({
    path: `/writing/${post.slug}`,
    title: post.title,
    description: post.summary,
    article: { publishedTime: post.date },
  })
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function Prose({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className="pt-4 text-2xl font-semibold text-white">
                {block.text}
              </h2>
            )
          case "list":
            return (
              <ul key={i} className="list-disc space-y-2 pl-5 text-gray-300">
                {block.items.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            )
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-purple-500/50 pl-5 text-gray-200 leading-relaxed italic"
              >
                {block.text}
              </blockquote>
            )
          case "code":
            return (
              <pre
                key={i}
                className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-950/60 p-4 text-sm text-gray-300"
              >
                <code>{block.code}</code>
              </pre>
            )
          default:
            return (
              <p key={i} className="leading-relaxed text-gray-300">
                {block.text}
              </p>
            )
        }
      })}
    </div>
  )
}

export default async function WritingPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  const others = posts.filter((p) => p.slug !== post.slug)

  return (
    <PageShell back={{ href: "/#blog", label: "All writing" }}>
        <article className="max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <div className="flex flex-wrap justify-center gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="border-cyan-500/30 text-cyan-300">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">{post.title}</h1>
            <p className="text-gray-400">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
            </p>
          </div>

          <Card className="bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-6 md:p-10">
              <Prose blocks={post.body} />
            </CardContent>
          </Card>

          <MoreLinks
            title="Also by Nora"
            items={others.map((p) => ({ href: `/writing/${p.slug}`, title: p.title, blurb: p.summary }))}
          />
        </article>
    </PageShell>
  )
}
