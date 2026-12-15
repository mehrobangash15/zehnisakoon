'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import { Language } from '@/lib/translations';
import BrandMark from './BrandMark';
import Icon from './Icon';

const LANGS: { code: Language; label: string }[] = [
  { code: 'ps', label: 'پښتو' },
  { code: 'ur', label: 'اردو' },
  { code: 'en', label: 'English' },
];

export const NAV: { href: string; icon: string; label: L; match?: string[] }[] = [
  { href: '/', icon: 'home', label: { ps: 'کور', ur: 'ہوم', en: 'Home' } },
  { href: '/support', icon: 'support', label: { ps: 'مرسته ترلاسه کړئ', ur: 'مدد حاصل کریں', en: 'Get Help' }, match: ['/support', '/talk', '/screening', '/women', '/youth', '/kp', '/directory', '/professional', '/assistant', '/prepare'] },
  { href: '/wellness', icon: 'sun', label: { ps: 'ورځنۍ ښه والی', ur: 'روزانہ تندرستی', en: 'Daily Wellness' }, match: ['/wellness', '/daily', '/mood', '/peaceful', '/exercises'] },
  { href: '/games', icon: 'puzzle', label: { ps: 'ذهني لوبې', ur: 'ذہنی کھیل', en: 'Mind Games' } },
  { href: '/learn', icon: 'book', label: { ps: 'زده کړه', ur: 'سیکھیں', en: 'Learn' }, match: ['/learn', '/library'] },
  { href: '/healing', icon: 'path', label: { ps: 'د رغېدو سفر', ur: 'شفا کا سفر', en: 'Healing Journey' }, match: ['/healing', '/grief', '/journal'] },
];

export function isActive(path: string, item: { href: string; match?: string[] }) {
  if (item.href === '/') return path === '/';
  return (item.match ?? [item.href]).some((p) => path === p || path.startsWith(p + '/'));
}

/** Sticky top bar on every page: original logo, main links, language switch and a clear emergency button. */
export default function SiteHeader() {
  const { lang, setLang, tr, dir } = useLanguage();
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const langLabel = tr({ ps: 'ژبه', ur: 'زبان', en: 'Language' });
  const navLabel = tr({ ps: 'اصلي لارښود', ur: 'مرکزی نیویگیشن', en: 'Main navigation' });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on navigation
  useEffect(() => { setOpen(false); }, [path]);

  // Menu: Escape closes it, focus moves into it and back to the button
  useEffect(() => {
    if (!open) return;
    const first = panel.current?.querySelector<HTMLElement>('a, button');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); menuBtn.current?.focus(); }
      if (e.key === 'Tab' && panel.current) {
        const items = [...panel.current.querySelectorAll<HTMLElement>('a, button')];
        const a = items[0], b = items[items.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
        else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header dir={dir} className={`site-header sticky top-0 z-40 ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[68px] flex items-center gap-2 sm:gap-3">
        <Link href="/" className="flex items-center gap-2.5 min-w-0 me-auto group rounded-2xl" aria-label="ZehniSakoon, ذہنی سکون">
          <BrandMark className="w-11 h-11 flex-shrink-0 transition-transform duration-500 group-hover:scale-110" />
          <span className="flex flex-col leading-none min-w-0" aria-hidden="true">
            <span lang="ur" className="brand-urdu text-ocean-700 text-[15px]">ذہنی سکون</span>
            <span lang="en" className="brand-latin text-calm-600 text-[12px] font-extrabold tracking-wide">ZehniSakoon</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center" aria-label={navLabel}>
          {NAV.map((n) => {
            const on = isActive(path, n);
            return (
              <Link key={n.href} href={n.href} aria-current={on ? 'page' : undefined}
                className={`nav-link px-3 whitespace-nowrap rounded-full text-[15px] font-semibold inline-flex items-center transition-colors ${on ? 'text-ocean-700' : 'text-gray-600 hover:text-ocean-700'}`}>
                {tr(n.label)}
              </Link>
            );
          })}
        </nav>

        {/* Phones: compact menu. Wider screens: all three languages visible at once. */}
        <label className="sr-only" htmlFor="zs-lang-select">{langLabel}</label>
        <select
          id="zs-lang-select"
          value={lang}
          onChange={(e) => setLang(e.target.value as Language)}
          className="sm:hidden h-11 rounded-full border border-[#d2d9cd] bg-white px-3 text-sm font-semibold text-ocean-700"
        >
          {LANGS.map((l) => (
            <option key={l.code} value={l.code} lang={l.code}>{l.label}</option>
          ))}
        </select>
        <div role="group" aria-label={langLabel} className="hidden sm:flex items-center rounded-full bg-white/80 border border-[#e4e6dd] p-1 shadow-[var(--zs-shadow-xs)]">
          <Icon name="globe" className="w-4 h-4 text-calm-600 mx-1.5" />
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              onClick={() => setLang(l.code)}
              aria-pressed={lang === l.code}
              className={`min-h-0 h-9 px-3 rounded-full text-sm font-bold transition-all duration-300 ${lang === l.code ? 'bg-ocean-700 text-white shadow-[0_6px_14px_-8px_rgba(36,92,72,.8)]' : 'text-ocean-700 hover:bg-lavender-100'}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <Link
          href="/crisis"
          aria-label={tr({ ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency help' })}
          className="h-11 min-h-0 inline-flex items-center gap-1.5 rounded-full bg-red-500 hover:bg-red-600 px-4 text-white text-sm font-bold transition-colors shadow-[0_8px_18px_-10px_rgba(163,65,47,.9)]"
        >
          <Icon name="phone" className="w-4 h-4" />
          <span className="hidden min-[400px]:inline">{tr({ ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency' })}</span>
        </Link>

        <button
          ref={menuBtn}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="zs-menu"
          aria-label={tr({ ps: 'مینو', ur: 'مینو', en: 'Menu' })}
          className="xl:hidden w-11 h-11 min-h-0 rounded-full bg-white border border-[#e4e6dd] flex items-center justify-center text-ocean-700 hover:bg-lavender-100 transition-colors"
        >
          <Icon name={open ? 'close' : 'menu'} className="w-5 h-5" />
        </button>
      </div>

      {open && (
        <>
          <div className="drawer-backdrop xl:hidden fixed inset-0 top-[68px] bg-[#263a32]/25 backdrop-blur-[2px]" onClick={() => setOpen(false)} aria-hidden="true" />
          <div ref={panel} id="zs-menu" className="drawer-panel xl:hidden absolute inset-x-3 sm:inset-x-auto sm:end-6 sm:w-[380px] top-[72px] rounded-3xl bg-white border border-[#e4e6dd] shadow-[var(--zs-shadow-lg)] p-3">
            <nav aria-label={navLabel}>
              <ul className="grid gap-1">
                {NAV.map((n) => {
                  const on = isActive(path, n);
                  return (
                    <li key={n.href}>
                      <Link href={n.href} aria-current={on ? 'page' : undefined} onClick={() => setOpen(false)}
                        className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 font-semibold transition-colors ${on ? 'bg-lavender-100 text-ocean-700' : 'text-gray-700 hover:bg-[#f6f8f3]'}`}>
                        <span className={`chip w-10 h-10 ${on ? 'bg-white text-ocean-700' : 'accent-teal'}`}><Icon name={n.icon} className="w-5 h-5" /></span>
                        <span className="flex-1">{tr(n.label)}</span>
                      </Link>
                    </li>
                  );
                })}
                <li className="mt-1 pt-2 border-t border-[#eef0e9]">
                  <Link href="/crisis" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 font-bold text-red-600 bg-red-50 hover:bg-red-100 transition-colors">
                    <span className="chip w-10 h-10 bg-white text-red-500"><Icon name="phone" className="w-5 h-5" /></span>
                    <span className="flex-1">{tr({ ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency Help' })}</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
