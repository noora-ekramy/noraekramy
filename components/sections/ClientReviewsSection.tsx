import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Calendar } from "lucide-react"
import Link from "next/link"

/**
 * Selected authentic client feedback. Wording preserved from the original
 * Upwork reviews. Stats wall and aggressive CTA removed on purpose.
 */
const selected = [
  {
    title: "Founder",
    date: "Feb 29, 2024 – Jul 25, 2024",
    review:
      "An outstanding AI engineer with exceptional technical skills and a deep understanding of AI and machine learning. Consistently delivers high-quality work, solving complex problems with efficiency and creativity. A great team player with excellent communication skills, always willing to share knowledge and mentor others.",
  },
  {
    title: "Random forest classification, CV and Neural network classification",
    date: "Nov 24, 2023 – Dec 15, 2023",
    review:
      "Throughout the project, brilliantly supported and helpful based on the requirements clarification and changes in the code. Would recommend without a doubt for any projects.",
  },
  {
    title: "Python Developer for LinkedIn Content Automation",
    date: "Mar 4, 2024 – May 4, 2025",
    review: "Highly competent and demonstrates clear expertise in her work!",
  },
] as const

export default function ClientReviewsSection() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-gradient-to-br from-indigo-900/20 to-purple-900/30 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center space-y-4 md:space-y-6 mb-16 md:mb-20 max-w-4xl mx-auto">
          <Badge
            variant="outline"
            className="w-fit mx-auto border-yellow-500/30 text-yellow-300 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm"
          >
            <Star className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2" />
            Feedback
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Selected Client Feedback
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
            A few notes from people I have built with. Wording left as written.
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-3 max-w-7xl mx-auto justify-items-center">
          {selected.map((review) => (
            <Card
              key={review.title}
              className="w-full bg-slate-800/50 border-slate-700/50 hover:border-yellow-500/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 group"
            >
              <CardContent className="p-5 md:p-6">
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 md:w-4 md:h-4 text-yellow-400 fill-current" />
                    ))}
                    <span className="text-yellow-400 font-semibold ml-2 text-sm md:text-base">5.0</span>
                  </div>

                  <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-yellow-400 transition-colors line-clamp-2">
                    {review.title}
                  </h3>

                  <div className="flex items-center text-xs md:text-sm text-gray-400">
                    <Calendar className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                    {review.date}
                  </div>

                  <blockquote className="text-gray-300 leading-relaxed text-sm italic border-l-2 border-yellow-500/30 pl-3 md:pl-4">
                    &ldquo;{review.review}&rdquo;
                  </blockquote>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-10">
          More context on{" "}
          <Link
            href="https://www.upwork.com/freelancers/~018ce771972a601739"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 underline underline-offset-4 hover:text-white transition-colors"
          >
            Upwork
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
