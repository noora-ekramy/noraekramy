import Header from "@/components/sections/Header"
import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import ProjectsSection from "@/components/sections/ProjectsSection"
import OpenSourceSection from "@/components/sections/OpenSourceSection"
import PublicationsSection from "@/components/sections/PublicationsSection"
import ExperienceSection from "@/components/sections/ExperienceSection"
import ClientReviewsSection from "@/components/sections/ClientReviewsSection"
import BlogSection from "@/components/sections/BlogSection"
import ContactSection from "@/components/sections/ContactSection"
import Footer from "@/components/sections/Footer"
import BackgroundElements from "@/components/BackgroundElements"
import { site, roles } from "@/content/site"

export const metadata = { alternates: { canonical: "/" } }

/** Structured data so search engines can connect this site to its profiles. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  url: site.url,
  image: `${site.url}/images/profile-enhanced.png`,
  worksFor: { "@type": "Organization", name: roles[0].company },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Ain Shams University" },
  sameAs: [site.links.github, site.links.linkedin, site.links.kaggle, site.links.researchgate],
}

/**
 * The page wrapper clips horizontally with `overflow-x-clip` rather than
 * `overflow-x-hidden`. Hidden turns the wrapper into a scroll container, which
 * silently breaks `position: sticky` for every descendant, including the
 * header and the stacking cards.
 */
export default function AIEngineerPortfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <BackgroundElements />
      <Header />
      <main id="main" className="relative">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <OpenSourceSection />
        <PublicationsSection />
        <ExperienceSection />
        <ClientReviewsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
