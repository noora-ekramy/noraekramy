import { Brain } from "lucide-react"
import Link from "next/link"
import { site } from "@/content/site"
import { socials, linkTarget } from "@/components/SocialLinks"

/**
 * Section links are written as "/#id" so they work from the case-study and
 * writing pages as well as from the home page.
 */
const columns = [
  {
    title: "On this site",
    links: [
      { name: "About", href: "/#about" },
      { name: "Work", href: "/#projects" },
      { name: "Open source", href: "/#open-source" },
      { name: "Publications", href: "/#publications" },
      { name: "Experience", href: "/#experience" },
      { name: "Writing", href: "/#blog" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { name: "GitHub", href: site.links.github },
      { name: "LinkedIn", href: site.links.linkedin },
      { name: "Kaggle", href: site.links.kaggle },
      { name: "ResearchGate", href: site.links.researchgate },
      { name: "Upwork", href: site.links.upwork },
    ],
  },
  {
    title: "Contact",
    links: [{ name: site.email, href: site.links.email }],
  },
]

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-16 md:py-20 border-t border-slate-800 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid gap-8 md:gap-12 sm:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          <div className="space-y-4 md:space-y-6 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex w-fit items-center space-x-2 md:space-x-3">
              <div className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-600">
                <Brain className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
              </div>
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                {site.name}
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Applied AI Engineer and Co-Founder at Youtiva. I design and build production AI systems —
              retrieval, structured extraction, evaluation, and human review where it matters.
            </p>
            <div className="flex space-x-3 md:space-x-4">
              {socials.map(({ label, href, icon: Icon, hover }) => (
                <a
                  key={label}
                  href={href}
                  {...linkTarget(href)}
                  aria-label={label}
                  title={label}
                  className={`text-gray-400 ${hover} transition-all duration-300 hover:scale-125 hover:-translate-y-1`}
                >
                  <Icon className="h-5 w-5 md:h-6 md:w-6" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="space-y-4 md:space-y-6">
              <h3 className="text-base md:text-lg font-semibold text-white">{column.title}</h3>
              <ul className="space-y-2 md:space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      {...linkTarget(link.href)}
                      className="text-gray-400 hover:text-white transition-colors text-sm md:text-base break-all"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t border-slate-800 mt-12 md:mt-16 pt-6 md:pt-8 max-w-7xl mx-auto">
          <p className="text-gray-400 text-xs md:text-sm text-center md:text-left">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
