import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';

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
  themeColor: '#065f46',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur" dir="rtl">
      <body className="min-h-screen antialiased">
        <LanguageProvider>
          {/* Decorative background elements */}
          <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            {/* Main gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-calm-50 via-ocean-50 to-lavender-50" />
            {/* Floating orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-calm-200/30 rounded-full blur-3xl animate-breathe" />
            <div className="absolute top-60 right-10 w-96 h-96 bg-ocean-200/20 rounded-full blur-3xl animate-breathe" style={{ animationDelay: '2s' }} />
            <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-lavender-200/20 rounded-full blur-3xl animate-breathe" style={{ animationDelay: '4s' }} />
          </div>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
