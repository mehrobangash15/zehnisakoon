'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, L } from '@/lib/LanguageContext';
import Icon from './Icon';

const ITEMS: { href: string; icon: string; label: L; match: string[] }[] = [
  { href: '/', icon: 'home', label: { ps: 'کور', ur: 'ہوم', en: 'Home' }, match: ['/'] },
  { href: '/wellness', icon: 'sun', label: { ps: 'ورځنی', ur: 'روزانہ', en: 'Daily' }, match: ['/wellness', '/daily', '/mood', '/peaceful', '/exercises'] },
  { href: '/games', icon: 'puzzle', label: { ps: 'لوبې', ur: 'کھیل', en: 'Games' }, match: ['/games'] },
  { href: '/learn', icon: 'book', label: { ps: 'زده کړه', ur: 'سیکھیں', en: 'Learn' }, match: ['/learn', '/library'] },
  { href: '/support', icon: 'support', label: { ps: 'مرسته', ur: 'مدد', en: 'Get Help' }, match: ['/support', '/talk', '/screening', '/women', '/youth', '/kp', '/directory', '/professional', '/assistant', '/prepare'] },
];

/** One-hand navigation for phones. Hidden on wider screens, where the header is enough. */
export default function BottomNav() {
  const { tr, dir } = useLanguage();
  const path = usePathname() || '/';
  const active = (m: string[]) => m.some((p) => (p === '/' ? path === '/' : path === p || path.startsWith(p + '/')));
  return (
    <nav
      dir={dir}
      aria-label={tr({ ps: 'اصلي لارښود', ur: 'مرکزی نیویگیشن', en: 'Main navigation' })}
      className="bottom-nav md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#fcfbf7]/95 backdrop-blur-md border-t border-[#e4e6dd] shadow-[0_-8px_24px_-18px_rgba(38,58,50,.35)] pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5 max-w-lg mx-auto">
        {ITEMS.map((it) => {
          const on = active(it.match);
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                aria-current={on ? 'page' : undefined}
                className="relative flex flex-col items-center justify-center gap-1 h-[68px] text-gray-500 hover:text-ocean-700 transition-colors"
              >
                <span className="relative w-14 h-8 flex items-center justify-center">
                  <span className="bn-pill" aria-hidden="true" />
                  <Icon name={it.icon} className="relative w-[22px] h-[22px]" />
                </span>
                <span className="text-[11px] font-bold leading-none" style={{ lineHeight: 1.4 }}>{tr(it.label)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
