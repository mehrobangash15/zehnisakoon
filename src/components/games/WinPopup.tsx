'use client';

import { useEffect, useRef } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import Icon from '../Icon';

/**
 * Congratulations shown as a popup OVER the finished game, so the person can
 * still see the completed puzzle or board behind it. "Close" hides the popup
 * and leaves the finished board on screen; the page shows its own small
 * "play again" bar after that. No browser dialogs are used.
 */
export default function WinPopup({ open, title, message, onClose, children, testId }: {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
  /** Action buttons (e.g. Again, Other game) */
  children?: React.ReactNode;
  testId?: string;
}) {
  const { tr, dir } = useLanguage();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // Move focus into the popup for keyboard and screen-reader users
    const first = box.current?.querySelector<HTMLElement>('button, a');
    first?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 pb-24 sm:pb-4 bg-[#263a32]/25 win-backdrop" onClick={onClose}>
      <div
        ref={box}
        dir={dir}
        role="dialog"
        aria-modal="true"
        aria-labelledby="win-title"
        data-testid={testId}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-[1.75rem] bg-white border border-[#e4e6dd] shadow-[0_24px_60px_-20px_rgba(38,58,50,.45)] p-6 text-center pop-in"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={tr({ ps: 'وتړئ او لوبه وګورئ', ur: 'بند کریں اور کھیل دیکھیں', en: 'Close and see the board' })}
          className="absolute top-3 end-3 w-10 h-10 min-h-0 rounded-full flex items-center justify-center text-gray-500 hover:bg-lavender-100"
        >
          <Icon name="close" className="w-5 h-5" />
        </button>
        <span className="mx-auto mb-3 w-14 h-14 rounded-full bg-calm-50 text-calm-700 flex items-center justify-center" aria-hidden="true">
          <Icon name="star" className="w-7 h-7" />
        </span>
        <p id="win-title" className="text-2xl font-bold text-ocean-700 mb-1">{title}</p>
        <p className="text-gray-600 mb-5">{message}</p>
        <div className="flex flex-wrap justify-center gap-2">{children}</div>
        <button type="button" onClick={onClose} className="mt-3 text-sm font-semibold text-calm-700 underline underline-offset-4">
          {tr({ ps: 'بشپړه لوبه وګورئ', ur: 'مکمل کھیل دیکھیں', en: 'See the finished board' })}
        </button>
      </div>
    </div>
  );
}
