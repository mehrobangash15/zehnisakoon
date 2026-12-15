'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { Helpline } from '@/data/helplines';
import Icon from './Icon';
import CheckedLine from './CheckedLine';

export default function HelplineCard({ h }: { h: Helpline }) {
  const { tr } = useLanguage();
  const urgent = h.group === 'emergency';
  return (
    <div className={`rounded-2xl p-4 border ${urgent ? 'bg-red-50 border-red-100' : 'glass-card'}`}>
      <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-start gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-800">{tr(h.name)}</h3>
          <p className="text-sm text-gray-600 mt-0.5">{tr(h.desc)}</p>
          <p className="text-xs text-gray-500 mt-1">{tr(h.hours)}</p>
        </div>
        <a
          href={`tel:${h.dial}`}
          className={`self-start flex-shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-bold text-white ${urgent ? 'bg-red-500 hover:bg-red-600' : 'bg-ocean-700 hover:bg-ocean-800'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}
          aria-label={`${tr({ ps: 'زنګ ووهئ', ur: 'کال کریں', en: 'Call' })} ${h.number}`}
        >
          <Icon name="phone" className="w-4 h-4" />
          <span dir="ltr">{h.number}</span>
        </a>
      </div>
      <CheckedLine date={h.lastChecked} source={typeof h.source === 'string' ? h.source : tr(h.source)} />
    </div>
  );
}
