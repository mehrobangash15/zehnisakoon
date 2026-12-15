'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { Helpline, STATUS_LABEL } from '@/data/helplines';
import Icon from './Icon';

/** One helpline: who runs it, what it is for, hours, coverage and how it was checked. */
export default function HelplineCard({ h }: { h: Helpline }) {
  const { tr } = useLanguage();
  const urgent = h.group === 'emergency';
  const host = (u: string) => new URL(u).hostname.replace(/^www\./, '');
  return (
    <div className={`rounded-2xl p-4 border ${urgent ? 'bg-red-50 border-red-100' : 'glass-card'}`} data-testid="helpline" data-id={h.id} data-status={h.status}>
      <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-start gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-800">{tr(h.name)}</h3>
          <p className="text-sm text-gray-600 mt-0.5">{tr(h.desc)}</p>
          <dl className="text-xs text-gray-600 mt-2 grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5">
            <dt className="font-semibold">{tr({ ps: 'اداره:', ur: 'ادارہ:', en: 'Run by:' })}</dt><dd>{tr(h.org)}</dd>
            <dt className="font-semibold">{tr({ ps: 'سیمه:', ur: 'علاقہ:', en: 'Covers:' })}</dt><dd>{tr(h.coverage)}</dd>
            <dt className="font-semibold">{tr({ ps: 'وختونه:', ur: 'اوقات:', en: 'Hours:' })}</dt><dd>{tr(h.hours)}</dd>
            <dt className="font-semibold">{tr({ ps: 'اړیکه:', ur: 'رابطہ:', en: 'Contact:' })}</dt><dd>{tr(h.contact)}</dd>
          </dl>
        </div>
        <a
          href={`tel:${h.dial}`}
          className={`self-start flex-shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-bold text-white ${urgent ? 'bg-red-600 hover:bg-red-700' : 'bg-ocean-700 hover:bg-ocean-800'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}
          aria-label={`${tr({ ps: 'زنګ ووهئ', ur: 'کال کریں', en: 'Call' })} ${tr(h.name)} ${h.number}`}
        >
          <Icon name="phone" className="w-4 h-4" />
          <span dir="ltr">{h.number}</span>
        </a>
      </div>
      {h.caution && (
        <p className="mt-2 text-xs font-semibold text-[#7a4a12] bg-sunset-50 border border-sunset-200 rounded-xl px-3 py-2" data-testid="helpline-caution">{tr(h.caution)}</p>
      )}
      <p className={`text-[11px] mt-2 ${h.status === 'confirm' ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
        {tr(STATUS_LABEL[h.status])} · {tr({ ps: 'وروستی ځل وکتل شو:', ur: 'آخری بار چیک کیا:', en: 'Last checked:' })} <span dir="ltr">{h.lastChecked}</span> · {tr({ ps: 'سرچینه:', ur: 'ماخذ:', en: 'Source:' })}{' '}
        <a lang="en" dir="ltr" className="underline" href={h.source} target="_blank" rel="noopener noreferrer">{host(h.source)}</a>
        {h.source2 && <>{', '}<a lang="en" dir="ltr" className="underline" href={h.source2} target="_blank" rel="noopener noreferrer">{host(h.source2)}</a></>}
      </p>
    </div>
  );
}
