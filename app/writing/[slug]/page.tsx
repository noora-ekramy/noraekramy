import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import BackgroundElements from "@/components/BackgroundElements"
import { getPost, posts, type Block } from "@/content/writing"

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug)
  if (!post) return {}
  return { title: `${post.title} — Nora Ekramy`, description: post.summary }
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

export default function WritingPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) notFound()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 overflow-x-hidden">
      <BackgroundElements />
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="container flex h-20 items-center justify-between px-4 md:px-6 mx-auto">
          <Link href="/#blog" className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Writing</span>
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Nora Ekramy
          </div>
        </div>
      </header>

      <main className="relative container px-4 md:px-6 py-16 mx-auto">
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
              {formatDate(post.date)} · {post.readingTime}
            </p>
          </div>

          <Card className="bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-6 md:p-10">
              <Prose blocks={post.body} />
            </CardContent>
          </Card>
        </article>
      </main>
    </div>
  )
}
