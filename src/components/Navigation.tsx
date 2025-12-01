import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

export default function Navigation({ nav }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-primary/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 py-4 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <a href="https://wavespeed.ai/" className="flex items-center" aria-label="WaveSpeed Home">
            <img
              src="https://d1q70pf5vjeyhc.wavespeed.ai/media/images/1753687853790377214_jkvrokhe.png"
              alt="WaveSpeed AI Logo"
              className="wavespeed-logo"
            />
          </a>

          <div className="hidden md:flex items-center space-x-8">
            <Button
              variant="ghost"
              onClick={() => scrollToSection('features')}
              className="text-text-light hover:text-white"
            >
              {nav.features}
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('how-it-works')}
              className="text-text-light hover:text-white"
            >
              {nav.howItWorks}
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('examples')}
              className="text-text-light hover:text-white"
            >
              {nav.examples}
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-text-light hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 py-4">
            <Separator className="mb-4" />
            <div className="flex flex-col space-y-4">
              <Button
                variant="ghost"
                onClick={() => scrollToSection('features')}
                className="text-text-light hover:text-white justify-start"
              >
                {nav.features}
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection('how-it-works')}
                className="text-text-light hover:text-white justify-start"
              >
                {nav.howItWorks}
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection('examples')}
                className="text-text-light hover:text-white justify-start"
              >
                {nav.examples}
              </Button>
              <Button
                onClick={() => scrollToSection('upload')}
                className="w-full"
              >
                {nav.tryNow}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

