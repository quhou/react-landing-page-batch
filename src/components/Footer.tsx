export default function Footer({ footer }: { footer: any }) {
  return (
    <footer className="relative bg-gray-900 dark:bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,hsl(var(--primary)/0%),hsl(var(--primary)/50%))] pointer-events-none"></div>
      <div className="relative max-w-7xl mx-auto">
        <div className="border-t border-gray-800 pt-8 flex items-center justify-between">
          <div className="flex flex-col md:flex-row justify-center items-center text-sm text-gray-400 space-y-4 md:space-y-0">
            <p>© 2025 WaveSpeed Studio. All rights reserved.</p>
          </div>
          <div className="md:col-span-2">
            <a href="https://wavespeed.ai/" className="mb-4 flex items-center gap-3">
              <img
                alt="WaveSpeed"
                width="120"
                height="24"
                className="h-6 w-auto"
                src="https://wavespeed.ai/studio/ecommerce/images/homePage/logo.png"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
