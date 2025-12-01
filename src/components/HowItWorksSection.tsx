import type { PageData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

export default function HowItWorksSection({ howItWorks }: { howItWorks: PageData["howItWorks"] }) {
  return (
    <section id="how-it-works" className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{howItWorks.heading}</h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">{howItWorks.description}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {howItWorks.items.map((item, index) => (
            <Card
              key={index}
              className="bg-accent text-center hover:transform hover:-translate-y-2 transition-all"
            >
              <CardHeader>
                <div className="bg-gradient-gray text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                  {item.serial}
                </div>
                <CardTitle className="text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-text-light">{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

