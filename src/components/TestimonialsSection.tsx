import { User, Star, StarIcon } from 'lucide-react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { Card, CardContent, CardHeader } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import type { PageData } from '@/types';

export default function TestimonialsSection({ testimonials }: { testimonials: PageData["testimonial"] }) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <FontAwesomeIcon key={index} icon={faStar} className={`w-4 h-4 ${index < rating ? 'fill-warning text-warning' : 'text-gray-600'}`} />
    ));
  };

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{testimonials.heading}</h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">{testimonials.description}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.items.map((testimonial, index) => (
            <Card key={index} className="bg-primary">
              <CardHeader>
                <div className="flex items-center">
                  <Avatar className="mr-4">
                    <AvatarFallback className="bg-highlight">
                      <User className="text-text-light" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <div className="flex text-warning">{renderStars(testimonial.rating)}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-text-light">"{testimonial.comment}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

