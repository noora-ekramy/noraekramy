import Link from "next/link"
import PageShell from "@/components/PageShell"

export const metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <PageShell back={{ href: "/", label: "Home" }}>
      <div className="mx-auto max-w-2xl py-16 text-center md:py-24">
        <p className="font-mono text-sm text-purple-300">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white md:text-5xl">This page doesn&apos;t exist</h1>
        <p className="mt-6 text-lg leading-relaxed text-gray-300">
          It may have moved when the site was reorganised. The work, writing and research are all
          reachable from the home page.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/#projects"
            className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            See the work
          </Link>
          <Link
            href="/#blog"
            className="rounded-xl border border-slate-600 px-6 py-3 font-semibold text-gray-200 transition-colors hover:border-slate-400 hover:text-white"
          >
            Read the writing
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
