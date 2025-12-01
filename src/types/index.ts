export interface PageData {
  language: string;
  title: string;
  nav: {
    features: string;
    howItWorks: string;
    examples: string;
    tryNow: string;
  };
  hero: {
    heading: string;
    description: string;
    seeAction: {
      heading: string;


      items: {
        title: string;
        imageUrl: string;
        imageAlt: string;
      }[];
    };
    removePhoto: {
      heading: string;
      prompt: {
        heading: string;
        placeholder: string;
      };
      upload: {
        heading: string;
      };
      processButton: string;
    };
  };
  trustIndicators: {
    items: {
      title: string;
      description: string;
    }[];
  };
  examples: {
    heading: string;
    description: string;
    items: {
      title: string;
      imageUrl: string;
      imageAlt: string;
      description: string;
    }[];
  };
  features: {
    heading: string;
    description: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
  howItWorks: {
    heading: string;
    description: string;
    items: {
      serial: string;
      title: string;
      description: string;
    }[];
  };
  testimonial: {
    heading: string;
    description: string;
    items: {
      name: string;
      stars: number;
      comment: string;
    }[];
  };
  faq: {
    heading: string;
    description: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  footer: {
    heading: string;
    description: string;
    ctaText: string;
    text: string;
  };
}



export const initialPageData: PageData = {
  language: "en",
  title: "Loading...",
  nav: {
    features: "Loading",
    howItWorks: "Loading",
    examples: "Loading",
    tryNow: "Loading",
  },
  hero: {
    heading: "Loading...",
    description: "Loading...",
    seeAction: {
      heading: "Loading...",
      items: [
        { title: "Before", imageUrl: "", imageAlt: "Loading..." },
        { title: "After", imageUrl: "", imageAlt: "Loading..." },
      ],
    },
    removePhoto: {
      heading: "Loading...",
      prompt: { heading: "Prompt", placeholder: "Loading..." },
      upload: { heading: "Loading..." },
      processButton: "Loading...",
    },
  },
  trustIndicators: {
    items: [
      { title: "0", description: "Loading..." },
      { title: "0", description: "Loading..." },
      { title: "0", description: "Loading..." },
      { title: "0", description: "Loading..." },
    ],
  },
  examples: {
    heading: "Loading...",
    description: "Loading...",
    items: [
      { title: "Loading...", imageUrl: "", imageAlt: "Loading...", description: "Loading..." },
      { title: "Loading...", imageUrl: "", imageAlt: "Loading...", description: "Loading..." },
    ],
  },
  features: {
    heading: "Loading...",
    description: "Loading...",
    items: [
      { icon: "", title: "Loading...", description: "Loading..." },
      { icon: "", title: "Loading...", description: "Loading..." },
      { icon: "", title: "Loading...", description: "Loading..." },
    ],
  },
  howItWorks: {
    heading: "Loading...",
    description: "Loading...",
    items: [
      { serial: "1", title: "Loading...", description: "Loading..." },
      { serial: "2", title: "Loading...", description: "Loading..." },
      { serial: "3", title: "Loading...", description: "Loading..." },
    ],
  },
  testimonial: {
    heading: "Loading...",
    description: "Loading...",
    items: [
      { name: "Loading...", stars: 0, comment: "Loading..." },
      { name: "Loading...", stars: 0, comment: "Loading..." },
      { name: "Loading...", stars: 0, comment: "Loading..." },
    ],
  },
  faq: {
    heading: "Loading...",
    description: "Loading...",
    items: [
      { title: "Loading...", description: "Loading..." },
      { title: "Loading...", description: "Loading..." },
      { title: "Loading...", description: "Loading..." },
      { title: "Loading...", description: "Loading..." },
    ],
  },
  footer: {
    heading: "Loading...",
    description: "Loading...",
    ctaText: "Loading...",
    text: "Loading...",
  },
};
