"use client";

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { PageData } from "@/types";
import { getCurLang, getCurTranslatedLinkWithSelectLang, getKeyword, getOriginKeyword, getTryButtonLink, LANGUAGES } from '@/lib/utils';

const nav = [
  {
    "label": "Home",
    "items": [
      [
        "Home",
        "https://wavespeed.ai/"
      ]
    ]
  },
  {
    "label": "AI Tools",
    "items": [
      [
        "AI Tools",
        "#ai_tools"
      ]
    ]
  },
  {
    "label": "Showcase",
    "items": [
      [
        "Showcase",
        "https://wavespeed.ai/studio/ecommerce/showcase"
      ]
    ]
  }
]
export default function Header({ header }: { header: any }) {
  const originKeyword: string = getOriginKeyword()
  document.querySelectorAll('a[href*="#"]').forEach((item: Element) => {
    item.addEventListener("click", (e: Event) => {
      // e.preventDefault(); // 阻止默认跳转

      const hash = item.getAttribute("href")!.split("#")[1];
      console.log(hash)
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
        });
      }

      history.pushState(null, "", "#" + hash);
    })
  })
  const initLang = getCurLang()

  const [isActive, setIsActive] = useState(false)
  const [lang, setLang] = useState(initLang)
  addEventListener("scroll", () => {
    setIsActive(window.scrollY > 10)
  })
  function selectLang(lang: string) {
    // location.href = '/feature/'
    const translatedLink = getCurTranslatedLinkWithSelectLang(originKeyword, lang)
    location.href = `/feature/${translatedLink}`
  }
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b ${isActive ? 'border-white/10 bg-black/50 backdrop-blur-lg' : 'border-transparent bg-transparent'} transition-all duration-300`}>
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link to="https://wavespeed.ai/studio/ecommerce" className="flex items-center">
          <img
            src="https://wavespeed.ai/studio/ecommerce/images/homePage/logo.png"
            alt="WaveSpeedAI"
            width={104}
            height={20}
            className="h-5 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden justify-end items-center flex-1 gap-1 lg:flex">
          <Select onValueChange={selectLang} defaultValue={lang}>
            <SelectTrigger
              /* 这里的样式完全还原你提供的 HTML class */
              className=" h-9 w-fix border-none bg-transparent px-3 py-2 text-sm text-white/70 hover:text-white focus:ring-0 focus:ring-offset-0 focus-visible:outline-none [&>span]:line-clamp-1"
            >
              <SelectValue placeholder="en" />
            </SelectTrigger>

            <SelectContent className="min-h-20 translate-y-12 border-white/10 bg-black/90 text-white backdrop-blur-xl">
              <SelectGroup>
                {Object.keys(LANGUAGES).map((lang,i) => {
                  return <SelectItem key={i} value={lang}>{LANGUAGES[lang]}</SelectItem>
                })}
              </SelectGroup>
            </SelectContent>
          </Select>
          {
            header.nav.map((item: any, i: number) => {

              return (
                <NavItem key={i} label={item.label} to={item.items[0][1]} />
              )
            })
          }
        </nav>

        {/* Right Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link to={getTryButtonLink()}>
            <Button
              variant="outline"
              className="cursor-pointer border-white/40 text-white hover:border-white hover:bg-white/10 px-7"
            >
              {header.tryText}
            </Button>
          </Link>
        </div>

      </div>
    </header>
  );
}

/* --- Navigation Item (no dropdown) --- */
function NavItem({ label, to }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white"
    >
      {label}
    </Link>
  );
}

/* --- Dropdown Menu --- */
function NavDropdown({ label, to, items }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to={to}
        className="flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white"
      >
        {label}
        <ChevronDown
          className={`h-4 w-4 text-white/50 transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
        />
      </Link>

      {/* Dropdown Panel */}
      <div
        className={`absolute left-0 top-full z-40 pt-3 transition-all duration-200 ${open
          ? "visible opacity-100 translate-y-0"
          : "invisible opacity-0 -translate-y-1"
          }`}
      >
        <div className="h-2 -mt-2"></div>
        <div className="min-w-[240px] rounded-2xl border border-white/10 bg-black/90 p-3 shadow-[0_30px_60px_-35px_rgba(15,23,42,0.75)] backdrop-blur-xl">
          <div className="space-y-1">
            {items.map(([title, url], idx) => (
              <Link
                key={idx}
                to={url}
                className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm text-white/70 transition duration-200 hover:bg-white/10 hover:text-white"
              >
                <span className="font-medium">{title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
