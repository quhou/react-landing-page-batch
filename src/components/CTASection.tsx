import type { PageData } from '@/types';
import { getTryButtonLink } from '@/lib/utils';
import { Mail } from 'lucide-react';

function MailIcon(props: any) {
  return (
    <svg viewBox="0 0 100 100" {...props}>
      <rect
        x="10"
        y="25"
        width="80"
        height="50"
        rx="6"
        ry="6"
        stroke="currentColor"
        strokeWidth="6"
        fill="none"
      />
      <path
        d="M10 30 L50 55 L90 30"
        stroke="currentColor"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CTASection({ cta }: { cta: any }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="section bg-black">
      <div className="max-w-7xl mx-auto text-center">
        <div className='opacity-100 transform-none'>
          <h2 className="heading-lg mb-6 text-white">{cta.heading}</h2>
          <p className="body-lg text-gray-400 mb-10">{cta.description}</p>
          <div className='flex justify-center items-center gap-6'>
            <a className='w-40' href="https://wavespeed.ai/static/contact">
              <button className="w-full cursor-pointer text-lg flex justify-center rounded-lg items-center gap-2 border border-white p-3">
                  <Mail className='text-white'/>
                <span className='text-white'>
                  {cta.contactUsText}
                </span>
              </button>
            </a>
            <span className='text-white body-lg'>
              Or
            </span>
            <a href={getTryButtonLink()}>
              <button className="btn-premium cursor-pointer text-lg">{cta.tryText}</button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

