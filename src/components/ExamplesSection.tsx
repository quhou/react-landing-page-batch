import type { PageData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';



export default function ExamplesSection({ examples }: { examples: PageData["examples"] }) {
  return (
    <section id="examples" className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{examples.heading}</h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">{examples.description}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {examples.items.map((item, index) => (
            <Card key={index} className="bg-transparent border-0">
              <div className="comparison-container">
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <CardHeader className="px-0">
                <CardTitle className="text-xl text-center mt-4">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-0">
                <CardDescription className="text-center">{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

