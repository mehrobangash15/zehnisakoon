'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

// Leaves the app at once for a neutral page. location.replace means the Back
// button will not return here. Pressing Escape three times does the same.
const NEUTRAL = 'https://www.google.com/search?q=weather';

export function quickExit() {
  try { sessionStorage.clear(); } catch {}
  window.location.replace(NEUTRAL);
}

export default function QuickExit() {
  const { tr } = useLanguage();
  useEffect(() => {
    let n = 0; let t: ReturnType<typeof setTimeout>;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      n += 1; clearTimeout(t); t = setTimeout(() => { n = 0; }, 1200);
      if (n >= 3) quickExit();
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); clearTimeout(t); };
  }, []);
  return (
    <button
      onClick={quickExit}
      data-testid="quick-exit"
      className="fixed bottom-[84px] md:bottom-4 end-4 z-50 rounded-full bg-gray-800 text-white px-5 py-3 font-bold shadow-lg hover:bg-gray-900"
      aria-label={tr({ ps: 'ژر وتل: دا پاڼه سمدستي پرېږدئ', ur: 'فوری باہر نکلیں: یہ صفحہ فوراً چھوڑیں', en: 'Quick exit: leave this page now' })}
    >
      {tr({ ps: 'ژر وتل ✕', ur: 'فوری باہر ✕', en: 'Quick exit ✕' })}
    </button>
  );
}
