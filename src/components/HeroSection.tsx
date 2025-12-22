import { Button } from './ui/button';
import type { PageData } from '@/types';
import { BASE_IMAGE_URL, getOriginKeyword, getTryButtonLink, kebeToPascal } from '@/lib/utils';

export default function HeroSection({ hero }: { hero: any }) {
  const originKeyword = kebeToPascal(getOriginKeyword())
  const image_url = `${BASE_IMAGE_URL}/${originKeyword}.png`
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-linear-to-b from-[#030033] via-[#030033] to-black pt-20 pb-[120px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
      </div>

      <div className="absolute inset-0 opacity-20 bg-[url('/images/noise.png')] pointer-events-none mix-blend-overlay"></div>

      <div className="container relative z-10 px-4 md:px-0 max-w-8xl flex flex-col lg:flex-row items-center gap-8 lg:gap-[32px]">
        <div className="flex flex-col gap-5 flex-1 shrink-0 text-center lg:text-left items-center lg:items-start">
          <div className="flex flex-col text-white w-full">
            <h1 className="font-serif w-full text-[48px] md:text-[60px] leading-[1.1] tracking-[-1.2px]">
              {hero.heading}
            </h1>
            <h2 className="font-roboto font-bold text-[36px] md:text-[50px] leading-[1.2] tracking-[-1px] mt-2">
              {hero.subHeading}
            </h2>
          </div>

          <p className="font-sans text-base md:text-[16px] leading-[24px] text-white/90 max-w-[800px]">
            {hero.description}
          </p>

          <div className="mt-4 w-[320px]">
            <Button
              asChild
              className="w-full bg-[#1a5ef4] text-white font-semibold text-[16px] leading-6 px-8 py-6 rounded-xl shadow-[0px_10px_25px_-5px_rgba(37,99,235,0.4)] hover:bg-blue-600 transition-colors"
            >
              <a href={getTryButtonLink()}>{hero.tryText}</a>
            </Button>
          </div>
        </div>

        <div className="relative w-full lg:w-[616px] lg:h-[439px] shrink-0">
          <div className="backdrop-blur-[5px] bg-white/70 border border-white/20 rounded-[24px] p-2 w-full h-full flex items-center justify-center">
            <div className="bg-blue-500/20 rounded-[16px] overflow-hidden w-full h-full relative">
              {/* <video
                src={hero.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              ></video> */}
              <img src={image_url} alt="" className="w-full h-full object-cover"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

