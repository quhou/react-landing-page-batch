import type { PageData } from "@/types";

export default function TrustIndicators({ indicators }: { indicators: PageData["trustIndicators"] }) {
  return (
    <section className="py-12 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {indicators.items.map((item, index) => (
            <div key={index}>
              <div className="text-3xl font-bold text-custom-pink">{item.title}</div>
              <div className="text-text-light">{item.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

