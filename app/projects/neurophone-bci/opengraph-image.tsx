import { ogCard, ogSize } from "@/lib/og"

export const alt = "NEUROPHONE brain-computer interface research"
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return ogCard({ eyebrow: "Peer-reviewed research", title: "NEUROPHONE: Real-Time Brain-Mobile Phone Interface" })
}
