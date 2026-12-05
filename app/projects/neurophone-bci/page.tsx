import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Download, Brain, Zap, Award, Calendar } from "lucide-react"
import PageShell from "@/components/PageShell"
import { publication } from "@/content/site"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/projects/neurophone-bci",
  title: "NEUROPHONE: brain-computer interface research",
  description:
    "Peer-reviewed P300 brain-computer interface that lets people with motor disabilities operate a smartphone. Graz BCI Conference 2024.",
  article: {},
})

export default function NeurophoneBCI() {
  return (
    <PageShell back={{ href: "/#publications", label: "Back to home" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <Badge variant="outline" className="border-purple-500/30 text-purple-300 px-4 py-2">
              <Brain className="h-4 w-4 mr-2" />
              Brain-Computer Interface
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {publication.title}
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              {publication.summary}
            </p>

            <div className="flex items-center justify-center flex-wrap gap-6 text-gray-400">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4" />
                <span>{publication.venue}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4" />
                <span>{publication.publisher}</span>
              </div>
            </div>

            <div className="flex items-center justify-center flex-wrap gap-4 pt-6">
              <Button asChild className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                <a href={publication.pdfPath} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4 mr-2" />
                  Download Paper
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-blue-500/50 bg-transparent text-blue-400 hover:bg-blue-500/10 hover:text-blue-300"
              >
                <a href={publication.doiUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View DOI
                </a>
              </Button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3 mb-16">
            <Card className="bg-slate-800/50 border-slate-700/50 hover:border-purple-500/50 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl flex items-center justify-center">
                    <Brain className="h-6 w-6 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">P300 BCI</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  A visual-attention interface that lets people with motor disabilities operate a smartphone
                  through EEG signals rather than physical input.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center">
                    <Zap className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">My contribution</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  EEG data collection, signal preprocessing, and CNN training on a co-authored paper.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 hover:border-indigo-500/50 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
                    <Award className="h-6 w-6 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Published results</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{publication.results}</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-slate-800/50 border-slate-700/50 mb-16">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-white mb-6">Honest limitations</h2>
              <p className="text-gray-300 leading-relaxed mb-4">{publication.limitations}</p>
              <p className="text-gray-400 leading-relaxed text-sm">{publication.funding}</p>
              <p className="text-gray-500 leading-relaxed text-sm mt-4">Authors: {publication.authors}</p>
            </CardContent>
          </Card>
        </div>
    </PageShell>
  )
}
