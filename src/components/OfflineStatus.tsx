'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import Icon from './Icon';
import { APP_VERSION } from '@/lib/app-config';

/** Registers the service worker and shows a small bar while the phone is offline. */
export default function OfflineStatus() {
  const { tr, dir } = useLanguage();
  const [online, setOnline] = useState(true);
  const [updated, setUpdated] = useState(false);

  useEffect(() => {
    setOnline(navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);

    const onMsg = (e: MessageEvent) => { if (e.data?.type === 'zs-updated') setUpdated(true); };
    let reg: ServiceWorkerRegistration | undefined;
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then((r) => { reg = r; }).catch(() => { /* offline mode simply stays off */ });
      navigator.serviceWorker.addEventListener('message', onMsg);
    }

    // Version check: if this page is older than the live app (for example a
    // tab left open, or a copy kept by the phone), offer a reload, and ask the
    // service worker to fetch the new version. Sends nothing about the user.
    const checkVersion = async () => {
      if (!navigator.onLine || document.visibilityState !== 'visible') return;
      try {
        const res = await fetch('/version.json', { cache: 'no-store' });
        if (!res.ok) return;
        const live = (await res.json()) as { version?: string };
        if (live.version && live.version !== APP_VERSION) {
          reg?.update().catch(() => {});
          setUpdated(true);
        }
      } catch { /* offline or blocked: try again next time */ }
    };
    checkVersion();
    document.addEventListener('visibilitychange', checkVersion);
    window.addEventListener('online', checkVersion);

    return () => {
      document.removeEventListener('visibilitychange', checkVersion);
      window.removeEventListener('online', checkVersion);
      navigator.serviceWorker?.removeEventListener('message', onMsg);
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  if (updated) {
    // A new version finished installing. We never reload by ourselves (that
    // could lose something the person is typing); they choose when.
    return (
      <div dir={dir} role="status" data-testid="update-ready" className="fixed bottom-[80px] md:bottom-3 inset-x-3 z-50 mx-auto max-w-md rounded-2xl bg-white border border-calm-300 shadow-lg px-4 py-3 text-sm flex items-center gap-3">
        <span className="flex-1 text-gray-700">{tr({ ps: 'د ذهني سکون نوې نسخه چمتو ده.', ur: 'ذہنی سکون کا نیا ورژن تیار ہے۔', en: 'A new version of ZehniSakoon is ready.' })}</span>
        <button onClick={() => location.reload()} className="bg-ocean-700 text-white rounded-full px-3 py-2 font-bold">{tr({ ps: 'تازه کړئ', ur: 'ریفریش کریں', en: 'Reload' })}</button>
        <button onClick={() => setUpdated(false)} className="text-gray-500 px-2">{tr({ ps: 'وروسته', ur: 'بعد میں', en: 'Later' })}</button>
      </div>
    );
  }
  if (online) return null;
  return (
    <div dir={dir} role="status" className="fixed bottom-[80px] md:bottom-3 inset-x-3 z-50 mx-auto max-w-md rounded-2xl bg-ocean-800 text-white px-4 py-3 text-sm flex items-center gap-3 shadow-lg">
      <Icon name="wifiOff" className="w-5 h-5 flex-shrink-0" />
      <span>
        {tr({
          ps: 'تاسو آفلاین یاست. خوندي شوې برخې او ستاسو یادښتونه کار کوي.',
          ur: 'آپ آف لائن ہیں۔ محفوظ شدہ حصے اور آپ کے نوٹس کام کرتے رہیں گے۔',
          en: 'You are offline. Saved sections and your notes still work.',
        })}
      </span>
    </div>
  );
}
