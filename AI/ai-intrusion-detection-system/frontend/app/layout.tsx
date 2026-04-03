import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'AI Intrusion Detection System',
  description: 'Real-time AI-powered network intrusion detection and monitoring platform',
  keywords: 'IDS, intrusion detection, AI, cybersecurity, network monitoring',
  authors: [{ name: 'AI-IDS' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f172a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-950 text-white min-h-screen antialiased">
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 px-3 sm:px-5 md:px-6 lg:px-8 py-5 sm:py-6 max-w-screen-2xl mx-auto w-full">
            {children}
          </main>
          <footer className="border-t border-dark-800/60 py-4 px-4 sm:px-8 text-center text-dark-600 text-xs">
            AI Intrusion Detection System &copy; {new Date().getFullYear()} &mdash; Powered by Next.js &amp; FastAPI
          </footer>
        </div>
      </body>
    </html>
  );
}
