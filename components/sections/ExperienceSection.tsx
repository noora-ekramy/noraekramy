import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap, Zap } from "lucide-react"
import { education, roles, skills } from "@/content/site"

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-32 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center space-y-4 md:space-y-6 mb-16 md:mb-20 max-w-4xl mx-auto">
          <Badge variant="outline" className="w-fit mx-auto border-orange-500/30 text-orange-300 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm">
            <Zap className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2" />
            Experience
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">Where I have built</h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-[800px] mx-auto leading-relaxed">
            Roles and the systems behind them — co-founding Youtiva, independent AI work, and earlier research internship experience.
          </p>
        </div>

        <div className="space-y-6 md:space-y-8 max-w-5xl mx-auto mb-16">
          {roles.map((role) => (
            <Card
              key={role.company}
              className="w-full bg-slate-800/50 border-slate-700/50 hover:border-orange-500/50 transition-all duration-500 hover:scale-[1.01] group"
            >
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start space-x-4 md:space-x-6">
                  <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Briefcase className="h-6 w-6 md:h-8 md:w-8 text-orange-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 md:mb-4 gap-2">
                      <div className="min-w-0">
                        <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-white group-hover:text-orange-300 transition-colors leading-tight">
                          {role.title}
                        </h3>
                        <p className="text-blue-400 text-sm md:text-base lg:text-lg font-medium">{role.company}</p>
                      </div>
                      <Badge variant="secondary" className="bg-orange-500/20 text-orange-300 px-2 py-1 md:px-3 text-xs md:text-sm whitespace-nowrap self-start">
                        {role.period}
                      </Badge>
                    </div>
                    <p className="text-gray-300 mb-4 leading-relaxed text-sm md:text-base">{role.summary}</p>
                    {role.highlights.length > 0 && (
                      <ul className="space-y-2 text-sm md:text-base text-gray-400 list-disc pl-5">
                        {role.highlights.map((item) => (
                          <li key={item} className="leading-relaxed">{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-5xl mx-auto mb-16 bg-slate-800/50 border-slate-700/50">
          <CardContent className="p-6 md:p-8 flex items-start gap-4 md:gap-6">
            <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-xl md:rounded-2xl flex items-center justify-center">
              <GraduationCap className="h-6 w-6 md:h-8 md:w-8 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-white">{education.degree}</h3>
              <p className="text-blue-400 text-base md:text-lg font-medium">{education.institution}</p>
              <p className="text-gray-400 mt-2 text-sm md:text-base">
                {education.department} · {education.location} · {education.period}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="max-w-5xl mx-auto">
          <h3 className="text-center text-2xl font-semibold text-white mb-8">Technical stack</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <Card key={group.group} className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-5">
                  <p className="text-purple-300 text-sm font-medium mb-3">{group.group}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge
                        key={item}
                        variant="outline"
                        className="border-blue-500/30 text-blue-300 text-xs"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
