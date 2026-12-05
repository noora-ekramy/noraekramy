import { Github, Linkedin, Mail } from "lucide-react"
import type { ComponentType } from "react"
import { KaggleIcon } from "@/components/icons"
import { site } from "@/content/site"

export type Social = {
  label: string
  href: string
  icon: ComponentType<{ className?: string }>
  hover: string
}

/** The four profile links shown as icons in the header, hero and footer. */
export const socials: Social[] = [
  { label: "GitHub", href: site.links.github, icon: Github, hover: "hover:text-purple-400" },
  { label: "LinkedIn", href: site.links.linkedin, icon: Linkedin, hover: "hover:text-blue-400" },
  { label: "Kaggle", href: site.links.kaggle, icon: KaggleIcon, hover: "hover:text-cyan-400" },
  { label: "Email", href: site.links.email, icon: Mail, hover: "hover:text-indigo-400" },
]

/** External links open in a new tab; mailto links do not. */
export function linkTarget(href: string) {
  return href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}
}
