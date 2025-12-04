import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function FAQSection({ faq }: { faq: any }) {
  return (
    <section className="w-full bg-black py-20 overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-16 items-start justify-center">

        <div className="flex flex-col gap-4 lg:w-[400px] shrink-0 text-center sticky lg:text-left top-24">
          <h2 className="font-sans font-bold text-[40px] md:text-[60px] leading-[1] tracking-[-1.5px] text-white">
            {faq.heading}
          </h2>
          <p className="font-sans font-normal text-[20px] leading-[28px] text-white">
            {faq.description}
          </p>
        </div>

        <div className="w-full lg:max-w-3xl flex flex-col">

          <Accordion type="single" collapsible className="text-white">

            {faq.items.map((item, i) => {
              return (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-white/20 ">
                  <AccordionTrigger className="py-6 text-left text-white hover:text-white/90 hover:cursor-pointer">
                    <span className="font-sans font-semibold text-[16px] leading-[24px] text-white group-hover:text-white/90 transition-colors pr-8">{item.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-[16px] leading-[26px] text-gray-400 transition-all duration-500 ease-out">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              )
            })}

          </Accordion>

        </div>
      </div>
    </section>
  );
}
