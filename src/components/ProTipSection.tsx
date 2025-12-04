import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, ArrowRight } from "lucide-react"

export default function ProTipSection({ proTip }: { proTip: any }) {
  return (
    <section className="section bg-black py-20">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Card className="group relative bg-[#111111] rounded-[32px] p-8 md:p-10 overflow-hidden border border-white/5">

            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-blue-400 text-sm font-medium tracking-wide uppercase mb-2">
                    {proTip.tag}
                  </p>

                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {proTip.heading}
                  </h3>
                </div>

                <div className="bg-[#1a1a1a] p-3 rounded-2xl border border-[#333]">
                  <Lightbulb className="w-6 h-6 text-blue-500" />
                </div>
              </div>

              <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-3xl">
                {proTip.description}
              </p>

              <a href="https://wavespeed.ai/studio/ecommerce/use-case/hd-upscale">
                <Button
                  variant="outline"
                  className="
                    cursor-pointer
                    inline-flex items-center gap-1 px-8 py-6
                    bg-white/5 hover:bg-white/10
                    border border-white/10 hover:border-white/20
                    rounded-full text-white font-medium transition-all group
                  "
                >
                  {proTip.buttonText}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
