import type { Metadata } from "next"

/**
 * Next merges metadata shallowly: a page that sets `openGraph` replaces the
 * layout's object rather than extending it. Pages spread these so the fields
 * shared by every page are not lost.
 */
export const openGraphBase = {
  siteName: "Nora Ekramy",
  locale: "en_US",
} satisfies Metadata["openGraph"]

export const twitterBase = {
  card: "summary_large_image",
} satisfies Metadata["twitter"]

export function pageMetadata({
  path,
  title,
  description,
  article,
}: {
  path: string
  title: string
  description: string
  article?: { publishedTime?: string }
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...openGraphBase,
      url: path,
      title,
      description,
      ...(article ? { type: "article", authors: ["Nora Ekramy"], ...article } : { type: "website" }),
    },
    twitter: { ...twitterBase, title, description },
  }
}
