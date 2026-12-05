import type { MetadataRoute } from "next"
import { site } from "@/content/site"
import { caseStudies } from "@/content/work"
import { posts } from "@/content/writing"

/**
 * No lastModified on pages without a real date: stamping every build as "now"
 * tells crawlers that unchanged pages changed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...caseStudies.map((study) => ({ url: `${site.url}/work/${study.slug}`, priority: 0.9 })),
    ...posts.map((post) => ({
      url: `${site.url}/writing/${post.slug}`,
      lastModified: new Date(post.date),
      priority: 0.7,
    })),
    { url: `${site.url}/projects/neurophone-bci`, priority: 0.8 },
  ]
}
