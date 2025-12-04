import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react";

import { useState } from "react";

import { snakeToPascal } from "@/lib/utils";
import KeyWordLink from "../data/keywordLink.json"



export default function RelatedAITools({ relatedAITools }: { relatedAITools: any }) {
  const initShowKeyword = KeyWordLink.slice(0, 30)
  const [showKeyword, setShowKeyword] = useState<any>(initShowKeyword)
  const [isExpend, setIsExpend] = useState(false)

  function toggleExpend() {
    const _is_expend = !isExpend
    setIsExpend(_is_expend)
    setShowKeyword(_is_expend ? KeyWordLink : initShowKeyword)
  }

  return (
    <section id="ai_tools" className="section bg-black py-20">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4 text-white">Related AI Tools</h2>
          <p className="body-lg text-gray-400">
            Explore more powerful AI tools for e-commerce
          </p>
        </div>

        {/* Tool Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          {showKeyword.map((item, index) => (
            <Button
              key={index}
              asChild
              className="
               p-6 bg-[#111111] border border-gray-800 rounded-full text-sm font-medium text-gray-300 hover:border-blue-500 hover:text-blue-400 transition-all"
            >
              <a href={Object.values(item)[0]}>{snakeToPascal(Object.keys(item)[0])}</a>
            </Button>
          ))}
        </div>

        {/* More/Less Button */}
        <div className="w-full flex justify-center items-center">
          <Button
            onClick={toggleExpend}
            className="
            cursor-pointer mt-6 p-6 bg-[#111111] border border-gray-800 text-6 font-bold text-gray-300 hover:border-blue-500 hover:text-blue-400 transition-all"
          >
            <p className="flex justify-center items-center gap-1">
              {isExpend ? <ChevronUp className="!w-6 !h-6" /> : <ChevronDown className="!w-6 !h-6" />}
              <span>
                {isExpend ? "Less" : "More"}
              </span>
            </p>
          </Button>
        </div>
      </div>
    </section>
  )
}
