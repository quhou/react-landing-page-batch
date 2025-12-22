import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { useParams, Link } from "react-router-dom";
import ButtonLink from "../data/buttonLink.json"

export const BASE_URL = "http://3.20.200.190:8000"
export const BASE_IMAGE_URL = `${BASE_URL}/static/images`

let allKeywordData: any = {}

let curLang = ""

export const setUtilsAllKeywordData = (data: any) => {
  allKeywordData = data
}
export const setCurLang = (lang: string) => {
  curLang = lang
}


export const LANGUAGES = {
  "en": "English",
  "fr": "French",
  "es": "Spanish",
  "pt": "Portuguese(Brasil)",
  "zh": "Simplified Chinese",
  "ru": "Russian",
  "de": "German",
  // "ar": "Arabic",
  "id": "Indonesian",
  "ko": "Korean",
  "jp": "Japanese",
}

export const LANGUAGES_WAVE_SPEED = {
  "en": "en",
  "fr": "fr",
  "es": "es",
  "pt": "pt",
  "zh": "en",
  "ru": "en",
  "de": "de",
  "id": "id",
  "ko": "ko",
  "jp": "ja",
}

export const LANGUAGES_WAVE_SPEED_ECOMMER = {
  "en": "en",
  "fr": "en",
  "es": "en",
  "pt": "en",
  "zh": "en",
  "ru": "en",
  "de": "en",
  "id": "en",
  "ko": "en",
  "jp": "en",
}


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getKeyword = () => {
  const params = useParams();
  return params["*"] || "";
}

export function getCurLang() {
  const params = useParams();
  const text = params["*"] || "";
  return allKeywordData[text].language
}

export function getOriginKeyword() {
  const params = useParams();
  const text = params["*"] || "";
  const keyword: string = allKeywordData[text].keyword
  // meme-generator
  return keyword
}


export function uppercaseFirstLetter(text: string) {
  return text[0].toUpperCase() + text.slice(1)
}

export const kebeToPascal = (kebeStr: string) => {
  if (!kebeStr || typeof kebeStr !== 'string') {
    return '';
  }

  return kebeStr
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export const snakeToPascal = (snakeStr: string) => {
  if (!snakeStr || typeof snakeStr !== 'string') {
    return '';
  }

  return snakeStr
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export const toLowerSnake = (str: string) =>
  str.trim().toLowerCase().replace(/\s+/g, "_");

export const toLowerKebe = (str: string) =>
  str.trim().toLowerCase().replace(/\s+/g, "-");


export function detectLanguage() {
  const params = useParams();
  const text = params["*"] || "";
  if (!text || typeof text !== "string") return "en";

  // 去掉空白与符号后再判断
  const s = text.replace(/[\s\d\.\,\!\?\-\_]/g, "");

  // 中文（包含简体/繁体）
  if (/[\u4e00-\u9fff]/.test(s)) return "zh";

  // 日文（平假名 + 片假名）
  if (/[\u3040-\u309f\u30a0-\u30ff]/.test(s)) return "jp";

  // 韩文（Hangul）
  if (/[\uac00-\ud7af]/.test(s)) return "ko";

  // Arabic
  if (/[\u0600-\u06FF]/.test(s)) return "ar";

  // Cyrillic → 俄语
  if (/[\u0400-\u04FF]/.test(s)) return "ru";

  // Latin letters → 英语 / 法语 / 西班牙语 / 葡萄牙语 / 德语 等
  if (/[a-zA-Z]/.test(s)) {
    // 进一步细分
    if (/[áéíóúñü]/i.test(s)) return "es"; // 西班牙语特征
    if (/[àâçéèêëîïôûùüÿœ]/i.test(s)) return "fr"; // 法语特征
    if (/[äöüß]/i.test(s)) return "de"; // 德语判断
    if (/[ãõ]/i.test(s)) return "pt"; // 葡萄牙语
    return "en"; // 默认英文
  }

  return "en";
}



export function isMatchAiTools() {

  const params = useParams();
  const path = params["*"];

  const target = allKeywordData[path]
  const isMatch = ButtonLink.some((item) => target?.keyword === toLowerKebe(item))

  return isMatch
};

export function getLinksWithLang(data: Array<any>, lang: string): Array<any> {
  return Object.keys(data).filter((key: string) => {
    return data[key].language === lang
  })
}

export function getTryButtonLink() {
  return isMatchAiTools() ? getCurLangEcommerceLink(curLang) : getCurLangStudioLink(curLang)
}

function getCurLangEcommerceLink(lang:string) {
    return `https://wavespeed.ai/${LANGUAGES_WAVE_SPEED_ECOMMER[lang]}/studio/ecommerce`
}


function getCurLangStudioLink(lang:string) {
    return `https://wavespeed.ai/${LANGUAGES_WAVE_SPEED[lang]}/studio`
}


export function getCurTranslatedLinkWithSelectLang(keyword: string, lang: string) {
  const curLangKeywords = Object.entries(allKeywordData).filter(([key, value]) => value.language === lang)
  const translatedItem = curLangKeywords.find(([key,value])=>value.keyword === keyword)[0]
  return translatedItem
}