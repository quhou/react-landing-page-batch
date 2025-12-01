import { useState } from 'react';
import { Sparkles, Image as ImageIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import type { PageData } from '@/types';

export default function HeroSection({ hero, onProcess }: { hero: PageData["hero"] }) {
  const [prompt, setPrompt] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onProcess) {
      onProcess({ prompt, file: selectedFile, imageUrl });
    }
  };

  return (
    <section className="bg-hero-gradient py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-text-gradient bg-clip-text text-transparent leading-tight">
            {hero.heading}
          </h1>
          <p className="text-xl text-text-light mb-10 max-w-2xl mx-auto">
            {hero.description}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-10 mt-10">
          {/* Example Section - Left */}
          <div className="flex-1 min-w-0 animate-slide-up">
            <Card className="shadow-2xl h-full">
              <CardHeader>
                <CardTitle className="text-center">{hero.seeAction.heading}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {hero.seeAction.items.map((item, index) => (
                    <div className="text-center" key={index}>
                      <h4 className="text-lg font-semibold mb-2 text-text-light">
                        {item.title}
                      </h4>
                      <div className="aspect-square rounded-xl overflow-hidden border-2 border-primary-gray">
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  ))}

                </div>
              </CardContent>
            </Card>
          </div>

          {/* upload Section - Right */}
          <div className="flex-1 min-w-0 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Card className="shadow-2xl h-full">
              <CardHeader>
                <CardTitle className="text-3xl text-center">{hero.removePhoto.heading}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Prompt Input */}
                  <div className="space-y-3">
                    <Label htmlFor="promptInput" className="text-lg font-semibold text-text-light flex items-center">
                      <Sparkles className="mr-2 text-primary-gray w-5 h-5" />
                      {hero.removePhoto.prompt.heading}
                    </Label>
                    <Textarea
                      id="promptInput"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder={hero.removePhoto.prompt.placeholder}
                      rows={3}
                      required
                    />
                  </div>

                  {/* File removePhoto Input */}
                  <div className="space-y-3">
                    <Label htmlFor="fileInput" className="text-lg font-semibold text-text-light flex items-center">
                      <ImageIcon className="mr-2 text-primary-gray w-5 h-5" />
                      {hero.removePhoto.upload.heading}
                    </Label>
                    <Input
                      type="file"
                      id="fileInput"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-gray file:text-white hover:file:bg-gray-600"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full py-4 rounded-xl font-bold text-lg" size="lg">
                    <Sparkles className="mr-2 w-5 h-5" />
                    {hero.removePhoto.processButton}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

