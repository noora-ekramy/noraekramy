import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Calendar, ArrowRight, MessageCircle, Sparkles } from "lucide-react"
import Link from "next/link"
import { posts } from "@/content/writing"

const icons = [Sparkles, MessageCircle, BookOpen] as const
const styles = [
  {
    gradient: "from-purple-500/20 to-indigo-600/20",
    hoverBorder: "hover:border-purple-500/50",
    titleHover: "group-hover:text-purple-400",
    button: "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10",
    icon: "text-purple-400",
  },
  {
    gradient: "from-blue-500/20 to-cyan-600/20",
    hoverBorder: "hover:border-blue-500/50",
    titleHover: "group-hover:text-blue-400",
    button: "text-blue-400 hover:text-blue-300 hover:bg-blue-500/10",
    icon: "text-blue-400",
  },
] as const

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export default function BlogSection() {
  return (
    <section id="blog" className="py-32 bg-gradient-to-br from-slate-900/50 to-blue-900/20 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center space-y-6 mb-20 max-w-4xl mx-auto">
          <Badge variant="outline" className="w-fit mx-auto border-cyan-500/30 text-cyan-300 px-4 py-2">
            <BookOpen className="w-4 h-4 mr-2" />
            Writing
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">Notes from building</h2>
          <p className="text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
            Patterns that keep showing up when AI systems move from demo to production.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto justify-items-center">
          {posts.map((post, index) => {
            const style = styles[index % styles.length]
            const Icon = icons[index % icons.length]
            return (
              <Link key={post.slug} href={`/writing/${post.slug}`} className="w-full">
                <Card
                  className={`bg-slate-800/50 border-slate-700/50 group ${style.hoverBorder} transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer overflow-hidden h-full`}
                >
                  <CardHeader>
                    <div
                      className={`w-full h-48 sm:h-52 md:h-56 bg-gradient-to-br ${style.gradient} rounded-xl mb-6 flex items-center justify-center relative overflow-hidden group-hover:scale-110 transition-transform duration-500`}
                    >
                      <Icon className={`h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 ${style.icon} z-10`} />
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400 mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(post.date)}</span>
                      <span>•</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <CardTitle className={`text-white ${style.titleHover} transition-colors text-xl`}>
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-gray-400 leading-relaxed">{post.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" size="sm" className={`${style.button} w-full justify-center`}>
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
