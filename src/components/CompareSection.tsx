import { Button } from "@/components/ui/button";
import { X, Check } from "lucide-react";
import { getKeyword, getTryButtonLink, snakeToPascal } from '@/lib/utils';

export default function CompareSection({ compare }: { compare: any }) {
  return (
    <section className="w-full bg-black py-[80px]">
      <div className="max-w-9xl mx-auto px-6 flex flex-col gap-[64px] items-center">
        {/* 标题 */}
        <div className="text-center max-w-9xl">
          <h2 className="font-sans font-medium text-[40px] md:text-[72px] leading-[1] text-white">
            WaveSpeed {snakeToPascal(getKeyword())} Solution
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 w-full max-w-[1280px] items-stretch justify-center">
          {/* 左边卡片（传统方式） */}
          <div className="flex-1 bg-[#262626] p-8 rounded-[24px] shadow-[6px_12px_32px_0px_rgba(0,0,0,0.12)] flex flex-col gap-8">
            <h3 className="font-bold text-[24px] leading-normal text-white">
              {compare.left.heading}
            </h3>

            <div className="flex flex-col gap-4">
              {compare.left.items.map((text, idx) => (
                <div key={idx} className="flex items-center gap-[9px]">
                  <div className="relative shrink-0 w-5 h-5 flex items-center justify-center">
                    <X className="w-4 h-4 text-white stroke-[3]" />
                  </div>
                  <p className="font-sans font-normal text-[16px] leading-[24px] text-white">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 右边卡片（AI 方案） */}
          <div className="flex-1 bg-linear-to-b from-[#1a5ef4] via-[#1a5ef4] to-[#4b80f6] p-8 rounded-[24px] shadow-[6px_12px_32px_0px_rgba(0,0,0,0.12)] flex flex-col gap-8 relative">
            <h3 className="font-bold text-[24px] leading-normal text-white">
              {compare.right.heading}
            </h3>

            <div className="flex flex-col gap-4">
              {compare.right.items.map((text, idx) => (
                <div key={idx} className="flex items-center gap-[9px]">
                  <div className="relative shrink-0 w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-[#1a5ef4] stroke-[3]" />
                  </div>
                  <p className="font-sans font-normal text-[16px] leading-[24px] text-white">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <a href={getTryButtonLink()}>
                <Button
                  className="cursor-pointer bg-white w-[212px] h-[48px] rounded-[16px] font-bold text-[20px] text-[#1a5ef4] hover:bg-gray-50 transition-colors"
                >
                  {compare.right.tryText}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
