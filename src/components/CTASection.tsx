import { Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import type { PageData } from '@/types';

interface Cta {
  heading: string,
  description: string,
  buttonText: string
}

export default function CTASection({ cta }: { cta: PageData["footer"] }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="upload" className="py-20 bg-gradient-gray">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">{cta.heading}</h2>
        <p className="text-xl mb-10 max-w-2xl mx-auto">{cta.description}</p>
        <Button
          onClick={scrollToTop}
          variant="outline"
          className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl"
          size="lg"
        >
          <Sparkles className="mr-2 w-5 h-5" />
          {cta.ctaText}
        </Button>
      </div>
    </section>
  );
}

