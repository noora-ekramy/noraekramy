import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, ShieldCheck, Gauge, Layers, Target } from "lucide-react"

const pillars = [
  {
    icon: ShieldCheck,
    title: "Constrained writes",
    desc: "Models propose structured intents. Humans or rules confirm before anything commits.",
    iconWrap: "bg-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Layers,
    title: "Document intelligence",
    desc: "Vision and staged pipelines for statements and documents that have no fixed layout.",
    iconWrap: "bg-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: Gauge,
    title: "Evaluation harnesses",
    desc: "Rule-based checks, model-graded metrics, and persona regression to catch drift.",
    iconWrap: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: Brain,
    title: "LLM orchestration",
    desc: "Multi-service agents with phase gates, retrieval, and thin channel adapters.",
    iconWrap: "bg-indigo-500/20",
    iconColor: "text-indigo-400",
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-32 bg-gradient-to-br from-slate-900/50 to-purple-900/20 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center space-y-6 mb-20">
          <Badge variant="outline" className="w-fit mx-auto border-purple-500/30 text-purple-300 px-4 py-2">
            <Target className="w-4 h-4 mr-2" />
            About Me
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">How I build AI systems</h2>
          <p className="text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
            Most of my work sits in financial operations, real estate, and document processing —
            domains where a wrong answer has real cost, so the system has to be designed around that.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          {pillars.map((item) => (
            <Card
              key={item.title}
              className="bg-slate-800/50 border-slate-700/50 text-center group hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer"
            >
              <CardHeader>
                <div
                  className={`mx-auto h-16 w-16 rounded-2xl ${item.iconWrap} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                </div>
                <CardTitle className="text-white text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
