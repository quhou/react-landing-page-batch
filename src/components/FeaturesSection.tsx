import { Zap, Users, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

const iconMap = {
  bolt: Zap,
  'user-friends': Users,
  'shield-alt': Shield,
};

export default function FeaturesSection({ features }) {
  return (
    <section id="features" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{features.heading}</h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">{features.description}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.items.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || Zap;
            return (
              <Card
                key={index}
                className="bg-primary hover:border-primary-gray transition-all hover:transform hover:-translate-y-2"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gray-500/10 rounded-lg flex items-center justify-center mb-6">
                    <IconComponent className="text-2xl text-primary-gray" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-text-light">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

