import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import BackgroundElements from "@/components/BackgroundElements"
import Footer from "@/components/sections/Footer"
import { site } from "@/content/site"

/**
 * Frame for every page other than the home page.
 *
 * `overflow-x-clip`, not `overflow-x-hidden`: hidden makes the wrapper a scroll
 * container, which stops the sticky header from sticking.
 */
export default function PageShell({
  back,
  children,
}: {
  back: { href: string; label: string }
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 overflow-x-clip">
      <BackgroundElements />
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="container flex h-16 md:h-20 items-center justify-between gap-4 px-4 md:px-6 mx-auto">
          <Link
            href={back.href}
            className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>{back.label}</span>
          </Link>
          <Link
            href="/"
            className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
          >
            {site.name}
          </Link>
        </div>
      </header>
      <main id="main" className="relative container px-4 md:px-6 py-12 md:py-16 mx-auto">{children}</main>
      <Footer />
    </div>
  )
}

/** "Keep reading" links at the end of a case study or essay. */
export function MoreLinks({
  title,
  items,
}: {
  title: string
  items: { href: string; title: string; blurb: string }[]
}) {
  if (items.length === 0) return null
  return (
    <section aria-labelledby="more-heading" className="mt-16">
      <h2 id="more-heading" className="text-xl font-semibold text-white mb-6">
        {title}
      </h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block h-full rounded-xl border border-slate-700/50 bg-slate-800/40 p-5 transition-colors hover:border-purple-500/50 hover:bg-slate-800/70"
            >
              <p className="font-medium text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.blurb}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
