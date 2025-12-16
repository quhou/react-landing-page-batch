import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react";

import { useEffect, useState } from "react";

import { detectLanguage, getCurLang, getLinksWithLang, kebeToPascal, snakeToPascal, toLowerKebe } from "@/lib/utils";
import KeyWordLink from "../data/keywordLink.json"

import keyword from "../data/keyword.json"


const languages = {
  "en": "English",
  "fr": "French",
  "es": "Spanish",
  "pt": "Portuguese",
  "zh": "Simplified Chinese",
  "ru": "Russian",
  "de": "German",
  "ar": "Arabic",
  "ko": "Korean",
  "jp": "Japanese",
}


export default function RelatedAITools({ relatedAITools, data }: { relatedAITools: any, data: any }) {
  const initLang = getCurLang()

  const [partShowKeyword, setPartShowKeyword] = useState<any>([])
  const [allKeyword, setAllShowKeyword] = useState<any>([])
  const [showKeyword, setShowShowKeyword] = useState<any>([])

  const [isExpend, setIsExpend] = useState(false)
  const [curLang, setCurLang] = useState(initLang)

  useEffect(() => {
    const links: any[] = getLinksWithLang(data, initLang)
    const part = links.slice(0, 30)
    setPartShowKeyword(part)
    setAllShowKeyword(links)
    setShowShowKeyword(part)
  }, []);

  function toggleExpend() {
    const _is_expend = !isExpend
    setIsExpend(_is_expend)
    setShowShowKeyword(_is_expend ? allKeyword : partShowKeyword)
  }

  function switchLanauge(lang: string) {
    setCurLang(lang)
    console.log("curLang: ", lang)
    updateLang(lang)
  }

  function updateLang(lang: string) {
    const links: any[] = getLinksWithLang(data, lang)
    console.log("curLinks: ", links.length)
    const part = links.slice(0, 30)
    setPartShowKeyword(part)
    setAllShowKeyword(links)
    setIsExpend(false)
    setShowShowKeyword(part)
  }

  return (
    <section id="ai_tools" className="section bg-black py-20">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4 text-white">{relatedAITools.heading}</h2>
          <p className="body-lg text-gray-400">
            {relatedAITools.description}
          </p>
        </div>
        {/* TapBar */}
        <div className="flex flex-wrap justify-center gap-3">
          {Object.keys(languages).map((lang, index) => (
            <Button
              onClick={switchLanauge.bind(null, lang)}
              key={index}
              className={
                `
                ${curLang === lang ? 'border-blue-500 text-blue-400' : 'border-gray-800 text-gray-300'} cursor-pointer p-6 bg-[#111111] border  rounded-xl text-sm font-medium  hover:border-blue-500 hover:text-blue-400 transition-all
              `}
            >
              {languages[lang]}
            </Button>
          ))}
        </div>
        <hr className="m-6 w-full h-[3px] bg-accent" />
        {/* Tool Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          {showKeyword.map((item, index: number) => (
            <Button
              key={index}
              asChild
              className="
               p-6 bg-[#111111] border border-gray-800 rounded-full text-sm font-medium text-gray-300 hover:border-blue-500 hover:text-blue-400 transition-all"
            >
              <a href={`/feature/${item}`}>{kebeToPascal(item)}</a>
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
