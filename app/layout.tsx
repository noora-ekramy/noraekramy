import type { Metadata } from "next"
import "./globals.css"
import MotionProvider from "@/components/motion/MotionProvider"

export const metadata: Metadata = {
  metadataBase: new URL("https://noraekramy.com"),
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
  authors: [{ name: "Nora Ekramy Mohammed", url: "https://noraekramy.com" }],
  creator: "Nora Ekramy",
  robots: "index, follow",
  openGraph: {
    title: "Nora Ekramy — Applied AI Engineer",
    description:
      "Applied AI engineer and Co-Founder at Youtiva. Building production AI systems with evaluation and human review.",
    url: "https://noraekramy.com",
    siteName: "Nora Ekramy",
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/profile-enhanced.png", alt: "Nora Ekramy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nora Ekramy — Applied AI Engineer",
    description:
      "Applied AI engineer and Co-Founder at Youtiva. Building production AI systems with evaluation and human review.",
    images: ["/images/profile-enhanced.png"],
  },
  alternates: {
    canonical: "https://noraekramy.com",
  },
  icons: {
    icon: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
