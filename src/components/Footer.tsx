import type { PageData } from "@/types";

export default function Footer({ footer }: { footer: PageData["footer"] }) {
  return (
    <footer className="bg-dark-bg py-8 border-t border-highlight">
      <div className="container mx-auto px-4 text-center">
        <p className="text-text-light text-sm">{footer.text}</p>
      </div>
    </footer>
  );
}

