import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ExternalLink, Download, Brain, Zap, Award, Calendar } from "lucide-react"
import Link from "next/link"
import BackgroundElements from "@/components/BackgroundElements"
import { publication } from "@/content/site"

export default function NeurophoneBCI() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 overflow-x-hidden">
      <BackgroundElements />
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="container flex h-20 items-center justify-between px-4 md:px-6 mx-auto">
          <Link href="/#projects" className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Nora Ekramy
          </div>
        </div>
      </header>

      <main className="relative container px-4 md:px-6 py-16 mx-auto">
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
                <span>{publication.authorNote}</span>
              </div>
            </div>

            <div className="flex items-center justify-center flex-wrap gap-4 pt-6">
              <Link href={publication.pdfPath} target="_blank" rel="noopener noreferrer">
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  <Download className="h-4 w-4 mr-2" />
                  Download Paper
                </Button>
              </Link>
              <Link href={publication.doiUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View DOI
                </Button>
              </Link>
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
                  EEG data collection, signal preprocessing, and CNN training — fourth of five authors on the paper.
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
      </main>
    </div>
  )
}
