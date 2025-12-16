import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getTryButtonLink } from '@/lib/utils';

export default function HowItWorksSection({ howItWorks }: { howItWorks: any }) {
  console.log(howItWorks)
  return (
    <section
      id="how-it-works"
      className="relative bg-black py-[80px] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="container max-w-7xl px-4 md:px-6 flex flex-col gap-[64px]">

        <div className="flex flex-col gap-[16px] items-center text-center w-full">
          <h2 className="font-sans font-medium text-[40px] md:text-[72px] leading-[1] text-white">
            {howItWorks.heading}
          </h2>
          <p className="font-sans font-normal text-[18px] md:text-[20px] leading-[28px] text-white/90">
            {howItWorks.description}
          </p>
        </div>

        <div className="grid gap-6 items-stretch md:grid-cols-2 lg:grid-cols-4">

          {howItWorks.steps.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <div
                key={i}
                className="group relative bg-[#111111] rounded-[32px] p-8 flex flex-col min-h-[240px] overflow-hidden"
              >
                {/* 背景装饰图形 */}
                <div className="absolute -top-6 -right-6 w-40 h-40 pointer-events-none">
                  <Icon className={cn("w-full h-full fill-current animate-spin-slow", `text-[${step.color}]`)} />
                </div>

                {/* 数字圆点 */}
                <div className="relative z-10 w-12 h-12 rounded-full bg-[#262626] flex items-center justify-center mb-auto">
                  <span className="font-medium text-[18px] text-white/80">{step.number}</span>
                </div>

                {/* 文本 */}
                <div className="relative z-10 mt-8 flex flex-col gap-3">
                  <h3 className="font-bold text-[24px] leading-[1.2] text-white">{step.title}</h3>
                  <p className="font-normal text-[16px] leading-[1.6] text-[#a3a3a3]">{step.text}</p>
                </div>
              </div>)
          })}

        </div>

        <div className="flex justify-center">
          <a href={getTryButtonLink()}>
            <Button
              className="cursor-pointer bg-[#1a5ef4] text-white text-[18px] font-bold px-12 py-8 rounded-full
            hover:bg-blue-600 transition-colors shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)]"
            >
              {howItWorks.generateText}
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}


const icons = {
  BlueStar(props: any) {
    return (
      <svg viewBox="0 0 100 100" {...props} style={{ animationDuration: "20s" }}>
        <path d="M50 0 L61 22 L85 15 L82 39 L100 50 L82 61 L85 85 L61 78 L50 100 L39 78 L15 85 L18 61 L0 50 L18 39 L15 15 L39 22 Z" />
      </svg>
    );
  },
  PurpleCircle(props: any) {
    return (
      <svg viewBox="0 0 100 100" {...props} style={{ animationDuration: "25s" }}>
        <path d="M50 10 C72 10 90 28 90 50 C90 72 72 90 50 90 C28 90 10 72 10 50 C10 28 28 10 50 10 Z M70 50 A20 20 0 1 1 30 50 A20 20 0 1 1 70 50 Z" />
      </svg>
    );
  },
  GreenSquares(props: any) {
    return (
      <svg viewBox="0 0 100 100" {...props} style={{ animationDuration: "20s" }}>
        <rect x="15" y="15" width="70" height="70" rx="14" transform="rotate(45 50 50)" />
        <rect x="15" y="15" width="70" height="70" rx="14" />
      </svg>
    );
  },
  OrangeHex(props: any) {
    return (
      <svg viewBox="0 0 100 100" {...props} style={{ animationDuration: "25s" }}>
        <path
          d="M50 5 L93 28 L93 72 L50 95 L7 72 L7 28 Z M50 35 L65 45 L65 55 L50 65 L35 55 L35 45 Z"
          fillRule="evenodd"
        />
      </svg>
    );
  }
}

const steps = [
  {
    number: "1",
    title: "Upload Image",
    text: "Upload your product photo or scene image",
    color: "text-[#3b82f6]",
    icon: icons.BlueStar
  },
  {
    number: "2",
    title: "Add Description",
    text: `Optional: Describe the motion you want (e.g., "rotate slowly")`,
    color: "text-[#a855f7]",
    icon: icons.PurpleCircle
  },
  {
    number: "3",
    title: "Select Model",
    text: "Choose Veo 3.1 for premium quality or Seedance for speed",
    color: "text-[#14b8a6]",
    icon: icons.GreenSquares
  },
  {
    number: "4",
    title: "Download Video",
    text: "Get HD video in 1-2 minutes with commercial license",
    color: "text-[#fb923c]",
    icon: icons.OrangeHex
  }
]
