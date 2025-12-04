import { Card } from "@/components/ui/card"
import { Film } from "lucide-react"

export default function EndlessPossibilitiesSection({endlessPossibilities}:{endlessPossibilities:any}) {

  return (
    <section className="section bg-black py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[40px] md:text-[72px] leading-[1] mb-4 text-white">
            {endlessPossibilities.heading}
          </h2>
          <p className="body-lg text-gray-400 max-w-2xl mx-auto">
            {endlessPossibilities.description}
          </p>
        </div>

        {/* Outer Card */}
        <Card className="bg-[#111111] p-8 rounded-[24px] border border-white/10">
          <div className="grid md:grid-cols-2 gap-6">
            {endlessPossibilities.items.map((text, i) => (
              <div key={i} className="flex items-start">
                <Film className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{text}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
