import type { Metadata, Viewport } from 'next';
import { Nunito, Noto_Nastaliq_Urdu, Noto_Naskh_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';

// English: Nunito, rounded like the letters in the logo
const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

// Urdu: classic Nastaliq
const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-nastaliq',
  display: 'swap',
});

// Pashto: clear Naskh that has every Pashto letter
const naskh = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-naskh',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ZehniSakoon — ذہنی سکون',
  description: 'د خیبر پښتونخوا د خلکو لپاره د ذهني سکون ایپ — Mental health support for the people of KP',
  manifest: '/manifest.json',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#005852',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur" dir="rtl" className={`${nunito.variable} ${nastaliq.variable} ${naskh.variable}`}>
      <body className="min-h-screen antialiased">
        <LanguageProvider>
          {/* One quiet leaf line in the corner, nothing else */}
          <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
            <svg className="absolute -top-6 -right-10 w-80 h-56 opacity-[0.16]" viewBox="0 0 320 220" fill="none">
              <g transform="translate(70 150) rotate(-28) scale(1.6)" stroke="#24a045" strokeLinecap="round">
                <path d="M0 0 C 30 -40, 90 -40, 120 0 C 90 40, 30 40, 0 0 Z" strokeWidth="1.3" />
                <path d="M0 0 L 112 0" strokeWidth="1" />
                <path d="M40 0 L 58 -14 M70 0 L 86 -12 M40 0 L 58 14 M70 0 L 86 12" strokeWidth="0.8" />
              </g>
            </svg>
          </div>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
