"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, ShieldCheck, Gauge, Layers, Target } from "lucide-react"
import { Stagger, StaggerItem } from "@/components/motion/Reveal"
import StackCards from "@/components/motion/StackCards"

const pillars = [
  {
    icon: ShieldCheck,
    title: "Constrained writes",
    desc: "Models propose structured intents. Humans or rules confirm before anything commits.",
    iconWrap: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "hover:border-purple-500/50",
  },
  {
    icon: Layers,
    title: "Document intelligence",
    desc: "Vision and staged pipelines for statements and documents that have no fixed layout.",
    iconWrap: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "hover:border-blue-500/50",
  },
  {
    icon: Gauge,
    title: "Evaluation harnesses",
    desc: "Rule-based checks, model-graded metrics, and persona regression to catch drift.",
    iconWrap: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    border: "hover:border-cyan-500/50",
  },
  {
    icon: Brain,
    title: "LLM orchestration",
    desc: "Multi-service agents with phase gates, retrieval, and thin channel adapters.",
    iconWrap: "bg-indigo-500/20",
    iconColor: "text-indigo-400",
    border: "hover:border-indigo-500/50",
  },
]

export default function AboutSection() {
  // The pillar cards are near-opaque rather than glassy: they physically stack
  // on scroll, and a translucent surface lets the card underneath read through.
  const cards = pillars.map((item, index) => (
    <Card
      key={item.title}
      className={`bg-slate-900/95 border-slate-700/50 backdrop-blur-xl shadow-2xl shadow-slate-950/60 transition-colors duration-500 ${item.border}`}
    >
      {/* min-height keeps the pinned card from looking marooned in the middle
          of a tall viewport while it is the active one. */}
      <CardContent className="p-8 md:p-10 lg:p-12 md:min-h-[300px] md:flex md:items-center">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:gap-8 md:text-left">
          <div
            className={`flex-shrink-0 h-16 w-16 md:h-20 md:w-20 rounded-2xl ${item.iconWrap} flex items-center justify-center`}
          >
            <item.icon className={`h-8 w-8 md:h-10 md:w-10 ${item.iconColor}`} />
          </div>
          <div className="space-y-3">
            <p className="text-sm font-mono text-gray-500">0{index + 1}</p>
            <h3 className="text-2xl md:text-3xl font-semibold text-white">{item.title}</h3>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-2xl">{item.desc}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  ))

  return (
    <section id="about" className="py-32 bg-gradient-to-br from-slate-900/50 to-purple-900/20 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <Stagger className="text-center space-y-6 mb-20">
          <StaggerItem>
            <Badge variant="outline" className="w-fit mx-auto border-purple-500/30 text-purple-300 px-4 py-2">
              <Target className="w-4 h-4 mr-2" />
              About Me
            </Badge>
          </StaggerItem>
          <StaggerItem>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">How I build AI systems</h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
              Most of my work sits in financial operations, real estate, and document processing —
              domains where a wrong answer has real cost, so the system has to be designed around that.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="text-base md:text-lg text-gray-400 max-w-[720px] mx-auto leading-relaxed">
              A pattern runs through that work: the model may propose, and the system decides what may
              commit. Deterministic code handles anything that is checkable. Evaluation is infrastructure,
              not a phase after the demo.
            </p>
          </StaggerItem>
        </Stagger>

        {/* No transformed wrapper here — an animated ancestor interferes with
            the sticky positioning the stack relies on. */}
        <StackCards items={cards} stickyTop="20vh" className="max-w-4xl mx-auto" />
      </div>
    </section>
  )
}
