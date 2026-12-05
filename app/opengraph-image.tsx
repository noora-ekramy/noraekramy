import { ogCard, ogSize } from "@/lib/og"

export const alt = "Nora Ekramy — Applied AI Engineer"
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return ogCard({ eyebrow: "Applied AI Engineer", title: "Building AI you can trust" })
}
