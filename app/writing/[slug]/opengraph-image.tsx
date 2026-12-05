import { getPost, posts } from "@/content/writing"
import { ogCard, ogSize } from "@/lib/og"

export const alt = "Essay by Nora Ekramy"
export const size = ogSize
export const contentType = "image/png"

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)
  return ogCard({ eyebrow: "Writing", title: post?.title ?? "Writing" })
}
