"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Calendar, ArrowRight, MessageCircle, Sparkles } from "lucide-react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { posts } from "@/content/writing"
import { Stagger, StaggerItem } from "@/components/motion/Reveal"
import ScrollDepth from "@/components/motion/ScrollDepth"
import GhostHeading from "@/components/motion/GhostHeading"
import { duration, ease, inViewOnce } from "@/lib/motion"

const icons = [Sparkles, MessageCircle, BookOpen] as const
const styles = [
  {
    gradient: "from-purple-500/20 to-indigo-600/20",
    hoverBorder: "group-hover:border-purple-500/60",
    titleHover: "group-hover:text-purple-400",
    button: "text-purple-400 group-hover:text-purple-300",
    icon: "text-purple-400",
  },
  {
    gradient: "from-blue-500/20 to-cyan-600/20",
    hoverBorder: "group-hover:border-blue-500/60",
    titleHover: "group-hover:text-blue-400",
    button: "text-blue-400 group-hover:text-blue-300",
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

/**
 * Editorial reveal: metadata, then title, then summary, then the arrow.
 * Hover and keyboard focus produce the same emphasis, so the affordance is not
 * pointer-only.
 */
function PostCard({ post, index }: { post: (typeof posts)[number]; index: number }) {
  const style = styles[index % styles.length]
  const Icon = icons[index % icons.length]
  const reduced = useReducedMotion()

  const beat = (order: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: inViewOnce,
    transition: { duration: duration.base, ease: ease.out, delay: index * 0.1 + order * 0.09 },
  })

  return (
    <Link href={`/writing/${post.slug}`} className="w-full group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400">
      <Card
        className={`bg-slate-800/50 border-slate-700/50 ${style.hoverBorder} transition-all duration-500 group-hover:-translate-y-2 group-hover:bg-slate-800/70 group-focus-visible:-translate-y-2 cursor-pointer overflow-hidden h-full`}
      >
        <CardHeader>
          <div
            className={`w-full h-48 sm:h-52 md:h-56 bg-gradient-to-br ${style.gradient} rounded-xl mb-6 flex items-center justify-center relative overflow-hidden`}
          >
            <Icon
              className={`h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 ${style.icon} z-10 transition-transform duration-700 group-hover:scale-110`}
            />
          </div>
          <motion.div {...beat(0)} className="flex items-center space-x-2 text-sm text-gray-400 mb-3">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(post.date)}</span>
            <span>•</span>
            <span>{post.readingTime}</span>
          </motion.div>
          <motion.div {...beat(1)}>
            <CardTitle
              className={`text-white ${style.titleHover} transition-[color,transform] duration-300 group-hover:translate-x-0.5 text-xl`}
            >
              {post.title}
            </CardTitle>
          </motion.div>
          <motion.div {...beat(2)}>
            <CardDescription className="text-gray-400 leading-relaxed transition-colors duration-300 group-hover:text-gray-300">
              {post.summary}
            </CardDescription>
          </motion.div>
        </CardHeader>
        <CardContent>
          <motion.div {...beat(3)}>
            <span
              className={`${style.button} flex h-9 w-full items-center justify-center rounded-md text-sm font-medium transition-colors group-hover:bg-white/5`}
            >
              Read the essay
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </motion.div>
        </CardContent>
      </Card>
    </Link>
  )
}

export default function BlogSection() {
  return (
    <section id="blog" className="py-32 bg-gradient-to-br from-slate-900/50 to-blue-900/20 relative">
      <GhostHeading>WRITING</GhostHeading>

      <div className="container px-4 md:px-6 mx-auto relative">
        <Stagger className="text-center space-y-6 mb-20 max-w-4xl mx-auto">
          <StaggerItem>
            <Badge variant="outline" className="w-fit mx-auto border-cyan-500/30 text-cyan-300 px-4 py-2">
              <BookOpen className="w-4 h-4 mr-2" />
              Writing
            </Badge>
          </StaggerItem>
          <StaggerItem>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">Notes from building</h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
              Patterns that keep showing up when AI systems move from demo to production.
            </p>
          </StaggerItem>
        </Stagger>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto justify-items-center">
          {posts.map((post, index) => (
            <ScrollDepth key={post.slug} className="w-full h-full" intensity={0.6}>
              <PostCard post={post} index={index} />
            </ScrollDepth>
          ))}
        </div>
      </div>
    </section>
  )
}
