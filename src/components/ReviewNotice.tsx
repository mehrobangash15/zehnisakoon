'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { REVIEW, REVIEW_LABEL, isClinicallyReviewed } from '@/data/review-status';
import Icon from './Icon';

/** Visible notice that a piece of health content has not yet had clinical review. Hidden once reviewed. */
export default function ReviewNotice({ area, updated, reviewed = false }: { area: keyof typeof REVIEW; updated?: string; reviewed?: boolean }) {
  const { tr } = useLanguage();
  const rec = REVIEW[area];
  const done = reviewed || isClinicallyReviewed(rec.status);
  return (
    <div data-testid="review-notice" data-status={done ? 'clinically-reviewed' : rec.status}
      className={`rounded-2xl px-4 py-3 mb-5 flex gap-2 text-sm ${done ? 'bg-calm-50 border border-calm-200 text-calm-800' : 'bg-sunset-50 border border-sunset-200 text-gray-700'}`}>
      <Icon name={done ? 'tick' : 'alert'} className={`w-5 h-5 flex-shrink-0 ${done ? 'text-calm-700' : 'text-[#7a5a1e]'}`} />
      <p>
        <strong>{tr(REVIEW_LABEL[reviewed ? 'clinically-reviewed' : rec.status])}.</strong>{' '}
        {!done && tr({
          ps: 'دا عمومي معلومات دي، نه طبي مشوره. یو کلینیکي ماهر لا دا نه دي کتلي.',
          ur: 'یہ عمومی معلومات ہیں، طبی مشورہ نہیں۔ کسی کلینیکل ماہر نے ابھی ان کا جائزہ نہیں لیا۔',
          en: 'This is general information, not medical advice. A clinician has not yet reviewed it.',
        })}
        {updated && <> {tr({ ps: 'وروستی تازه کول:', ur: 'آخری تجدید:', en: 'Last updated:' })} <span dir="ltr">{updated}</span></>}
      </p>
    </div>
  );
}
