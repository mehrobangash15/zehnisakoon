import type { Metadata, Viewport } from 'next';
import { Nunito, Noto_Nastaliq_Urdu, Noto_Naskh_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import OfflineStatus from '@/components/OfflineStatus';
import ReminderWatcher from '@/components/ReminderWatcher';
import BottomNav from '@/components/BottomNav';
import SkipLink from '@/components/SkipLink';

const LANG_BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{var l=localStorage.getItem('zs-lang');if(l==='ps'||l==='en'){d.lang=l;d.dir=l==='en'?'ltr':'rtl';d.classList.add('zs-lang-pending');setTimeout(function(){d.classList.remove('zs-lang-pending')},2000);}}catch(e){}})();`;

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
  description: 'Your Mind Matters. You Are Not Alone. Free mental wellbeing support in Pashto, Urdu and English for Khyber Pakhtunkhwa.',
  appleWebApp: { capable: true, title: 'ZehniSakoon', statusBarStyle: 'default' },
  manifest: '/manifest.json',
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#005852',
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur" dir="rtl" className={`${nunito.variable} ${nastaliq.variable} ${naskh.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply the saved language before the first paint, so pages never flash in the wrong language */}
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />
      </head>
      <body className="min-h-screen antialiased">
        {/* Soft drifting colour behind every page */}
        <div className="zs-sky" aria-hidden="true"><span className="b1" /><span className="b2" /><span className="b3" /></div>
        <LanguageProvider>
          <div id="zs-app">
            <SkipLink />
            <SiteHeader />
            <main id="main">
              {children}
            </main>
            <SiteFooter />
            <BottomNav />
          </div>
          <OfflineStatus />
          <ReminderWatcher />
        </LanguageProvider>
      </body>
    </html>
  );
}
