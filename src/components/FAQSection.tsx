import type { PageData } from '@/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Card } from './ui/card';



export default function FAQSection({ faq }: { faq: PageData["faq"] }) {
  return (
    <section className="py-20 bg-accent">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{faq.heading}</h2>
          <p className="text-xl text-text-light">{faq.description}</p>
        </div>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faq.items.map((item, index) => (
            <Card key={index} className="bg-primary border-highlight">
              <AccordionItem value={`item-${index}`} className="border-0">
                <AccordionTrigger className="px-6 py-4 text-lg font-semibold text-left hover:no-underline">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <p className="text-text-light">{item.description}</p>
                </AccordionContent>
              </AccordionItem>
            </Card>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

