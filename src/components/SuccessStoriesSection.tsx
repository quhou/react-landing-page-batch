import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Clock, ArrowRight } from "lucide-react"

export default function SuccessStories({ successStories }: { successStories: any }) {
  return (
    <section className="relative bg-black py-20 flex flex-col items-center justify-center overflow-hidden">
      <div className="container max-w-[1280px] px-4 md:px-6 flex flex-col gap-16">

        {/* 标题 */}
        <div className="flex flex-col gap-4 items-center text-center">
          <h2 className="font-sans font-medium text-4xl md:text-7xl leading-none text-white">
            {successStories.heading}
          </h2>
          <p className="text-lg md:text-xl text-white/90">
            {successStories.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {successStories.items.map((item, i) => {
            return (
              <Card key={i} className="relative bg-[#111] p-8 md:p-10 rounded-[32px] overflow-hidden border-none">
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col gap-6">

                  <CardHeader className="flex flex-row justify-between items-start p-0">
                    <div>
                      <Badge className="bg-blue-500/10 text-blue-400 text-xs font-medium px-2 py-1 uppercase">
                        {item.tag}
                      </Badge>
                      <h3 className="w-full text-2xl md:text-3xl font-bold text-white mt-2">
                        {item.heading}
                      </h3>
                    </div>

                    <div className="bg-[#1a1a1a] p-3 rounded-2xl border border-[#333]">
                      {i == 0 ? <DollarSign className="w-6 h-6 text-blue-500" /> : <Clock className="w-6 h-6 text-blue-500" />}
                    </div>
                  </CardHeader>

                  <CardContent className="bg-[#1a1a1a] rounded-2xl p-4 border border-[#333] grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                    <div className="text-center">
                      <p className="text-xs text-gray-500 uppercase mb-1">{item.before.label}</p>
                      <p className="text-lg font-semibold text-gray-400 line-through decoration-red-500/50">{item.before.text}</p>
                    </div>

                    <ArrowRight className="w-5 h-5 text-gray-600" />

                    <div className="text-center">
                      <p className="text-xs text-blue-400 uppercase mb-1">{item.after.label}</p>
                      <p className="text-xl font-bold text-white">{item.after.text}</p>
                    </div>
                  </CardContent>

                  <div className="flex flex-col gap-2 mt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl md:text-5xl font-bold text-white">{item.value}</span>
                      <span className="text-lg text-gray-400">{item.key}</span>
                    </div>
                    <p className="text-gray-500 text-sm italic border-l-2 border-[#333] pl-4">
                      "{item.description}"
                    </p>
                  </div>

                </div>
              </Card>
            )
          })}

        </div>

      </div>
    </section>
  )
}
