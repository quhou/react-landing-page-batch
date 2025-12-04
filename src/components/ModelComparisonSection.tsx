import { Check } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function ModelComparison({ modelComparison }: { modelComparison: any }) {
  return (
    <section className="section bg-black py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="heading-lg text-white mb-4">{modelComparison.heading}</h2>
          <p className="body-lg text-gray-400 max-w-2xl mx-auto">
            {modelComparison.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {modelComparison.items.map((text, i) => (
            <Card
              key={i}
              className="flex flex-row items-start gap-3 p-4 bg-[#111111] border border-white/10 rounded-lg"
            >
              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-white" strokeWidth="2" />
              </div>
              <span className="text-gray-300">{text}</span>

            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
