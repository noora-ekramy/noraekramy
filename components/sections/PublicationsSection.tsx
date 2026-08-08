import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, ExternalLink, Award, Download } from "lucide-react"
import Link from "next/link"
import { publication } from "@/content/site"

export default function PublicationsSection() {
  return (
    <section id="publications" className="py-32 bg-gradient-to-br from-purple-900/20 to-slate-900/50 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center space-y-6 mb-20 max-w-4xl mx-auto">
          <Badge variant="outline" className="w-fit mx-auto border-purple-500/30 text-purple-300 px-4 py-2">
            <BookOpen className="w-4 h-4 mr-2" />
            Publications
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">Research & Publications</h2>
          <p className="text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
            Peer-reviewed work in brain-computer interfaces — stated carefully against the paper itself.
          </p>
        </div>

        <div className="space-y-8 max-w-5xl mx-auto">
          <Card className="bg-slate-800/50 border-slate-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02]">
            <CardContent className="p-8">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center">
                  <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-10 lg:w-10 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-3 hover:text-purple-400 transition-colors">
                    {publication.title}
                  </h3>
                  <p className="text-gray-300 mb-3 leading-relaxed">{publication.summary}</p>
                  <p className="text-gray-400 mb-3 leading-relaxed text-sm md:text-base">{publication.results}</p>
                  <p className="text-gray-500 mb-4 leading-relaxed text-sm border-l-2 border-purple-500/30 pl-4">
                    {publication.limitations}
                  </p>
                  <div className="flex items-center flex-wrap gap-4 text-sm text-gray-400 mb-4">
                    <span>{publication.venue}</span>
                    <span>•</span>
                    <span>{publication.publisher}</span>
                    <span>•</span>
                    <Badge variant="secondary" className="bg-purple-500/20 text-purple-300">
                      <Award className="w-3 h-3 mr-1" />
                      {publication.authorNote}
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-500 mb-2">Authors: {publication.authors}</div>
                  <div className="text-xs text-gray-500 mb-4">DOI: {publication.doi}</div>
                  <div className="flex items-center flex-wrap gap-3">
                    <Link href={publication.pdfPath} target="_blank" rel="noopener noreferrer">
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </Link>
                    <Link href={publication.doiUrl} target="_blank" rel="noopener noreferrer">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-blue-500/50 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View DOI
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
