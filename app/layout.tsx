import type { Metadata, Viewport } from "next"
import "./globals.css"
import MotionProvider from "@/components/motion/MotionProvider"
import { site } from "@/content/site"
import { openGraphBase, twitterBase } from "@/lib/seo"

const description =
  "Applied AI engineer and Co-Founder at Youtiva. Building production AI systems with evaluation and human review."

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nora Ekramy — Applied AI Engineer",
    template: "%s — Nora Ekramy",
  },
  description:
    "Applied AI engineer and Co-Founder at Youtiva. Building production AI systems: document intelligence, retrieval, LLM orchestration with validation and human review, and evaluation infrastructure.",
  keywords: [
    "Applied AI Engineer",
    "AI Engineer",
    "Nora Ekramy",
    "Youtiva",
    "LLM systems",
    "Document intelligence",
    "AI evaluation",
  ],
  authors: [{ name: site.fullName, url: site.url }],
  creator: "Nora Ekramy",
  // No site-wide canonical here: it would be inherited by every page and tell
  // search engines that each case study is a copy of the home page.
  openGraph: {
    ...openGraphBase,
    type: "website",
    url: "/",
    title: "Nora Ekramy — Applied AI Engineer",
    description,
  },
  twitter: {
    ...twitterBase,
    title: "Nora Ekramy — Applied AI Engineer",
    description,
  },
  icons: {
    icon: "/favicon.svg",
  },
}

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
