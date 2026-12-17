import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Fraunces, Noto_Nastaliq_Urdu, Noto_Naskh_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import OfflineStatus from '@/components/OfflineStatus';
import ReminderWatcher from '@/components/ReminderWatcher';
import BottomNav from '@/components/BottomNav';
import SkipLink from '@/components/SkipLink';
import FancyCursor from '@/components/FancyCursor';
import { APP_VERSION } from '@/lib/app-config';

// Runs before the first paint. Pages are prerendered in Urdu, so when the saved language is
// Pashto or English the page stays hidden until React has switched it (see LanguageContext).
// On slow connections that can take many seconds, so we only give up and show the page if the
// scripts have fully loaded and the app still has not started (a real error), or after 30 s.
const LANG_BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{var l=localStorage.getItem('zs-lang');if(l==='ps'||l==='en'){d.lang=l;d.dir=l==='en'?'ltr':'rtl';d.classList.add('zs-lang-pending');var show=function(){d.classList.remove('zs-lang-pending')};window.addEventListener('load',function(){setTimeout(show,5000)});setTimeout(show,30000);}}catch(e){}})();`;

// English body: Plus Jakarta Sans, clear and modern at small sizes
const body = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

// English headings: Fraunces, a soft and warm serif (headings only)
const display = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display-en',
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
  metadataBase: new URL('https://zehnisakoon.vercel.app'),
  title: 'ZehniSakoon — ذہنی سکون',
  description: 'Your Peace Matters. We Are With You. Free mental wellbeing support in Pashto, Urdu and English for Khyber Pakhtunkhwa.',
  // Link previews (WhatsApp, Facebook, LinkedIn) use the original logo
  openGraph: {
    type: 'website',
    siteName: 'ZehniSakoon',
    title: 'ZehniSakoon — ذہنی سکون',
    description: 'Free mental wellbeing support in Pashto, Urdu and English for Khyber Pakhtunkhwa. Private by design: no account, no ads, no tracking.',
    url: '/',
    images: [{ url: '/logo.png', alt: 'ZehniSakoon logo' }],
  },
  twitter: { card: 'summary', title: 'ZehniSakoon — ذہنی سکون', images: ['/logo.png'] },
  appleWebApp: { capable: true, title: 'ZehniSakoon', statusBarStyle: 'default' },
  manifest: '/manifest.json',
  // Same single version as the footer (src/lib/app-config.ts)
  other: { 'application-version': APP_VERSION },
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f8f7f1',
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur" dir="rtl" translate="no" className={`${body.variable} ${display.variable} ${nastaliq.variable} ${naskh.variable}`} suppressHydrationWarning>
      <head>
        {/* The app has its own Pashto/Urdu/English switch: stop browser auto-translate from changing the chosen language */}
        <meta name="google" content="notranslate" />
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
          <FancyCursor />
        </LanguageProvider>
      </body>
    </html>
  );
}
