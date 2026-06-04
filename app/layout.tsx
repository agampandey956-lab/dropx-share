import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "DropX - Share files instantly",
  description: "Simple and fast file sharing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">DropX</span>
              </Link>
              <div className="flex items-center gap-1 md:gap-4">
                <Link 
                  href="/" 
                  className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-all duration-200 text-sm font-medium"
                >
                  Home
                </Link>
                <Link 
                  href="/about" 
                  className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-all duration-200 text-sm font-medium"
                >
                  About
                </Link>
                <Link 
                  href="/faqs" 
                  className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-all duration-200 text-sm font-medium"
                >
                  FAQs
                </Link>
                <Link 
                  href="/terms" 
                  className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-all duration-200 text-sm font-medium"
                >
                  Terms & Conditions
                </Link>
                <a 
                  href="https://www.effectivecpmnetwork.com/w53cczc9vf?key=5306eae66effae488bf818302b812fe0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg text-blue-400 hover:text-blue-300 hover:bg-gray-800 transition-all duration-200 text-sm font-medium"
                >
                  Sponsored
                </a>
              </div>
            </div>
          </div>
        </nav>
        <main className="pt-16">
          <div className="w-full flex justify-center py-6 border-b border-gray-800 bg-gray-900/30">
            <div id="container-dd56baff4a36877fbbf4a15db9d9965a"></div>
          </div>
          {children}
        </main>

        {/* Adsterra Scripts */}
        <Script 
          id="adsterra-social"
          src="https://pl29631889.effectivecpmnetwork.com/07/18/e6/0718e6bae778685f8b03d0ad140f0085.js" 
          strategy="afterInteractive" 
        />
        <Script 
          id="adsterra-banner"
          src="https://pl29631890.effectivecpmnetwork.com/dd56baff4a36877fbbf4a15db9d9965a/invoke.js" 
          strategy="afterInteractive"
          data-cfasync="false"
        />
      </body>
    </html>
  );
}
