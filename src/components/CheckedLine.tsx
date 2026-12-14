'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

/** "Checked on <date> · <source>" in the reader's language. Old checks are flagged. */
export default function CheckedLine({ date, source, warnIfOld = false }: { date: string; source: string; warnIfOld?: boolean }) {
  const { tr } = useLanguage();
  const [old, setOld] = useState(false);
  // Checked after mount, so the static page and the phone agree
  useEffect(() => { setOld(warnIfOld && Date.now() - new Date(date).getTime() > 365 * 86400000); }, [date, warnIfOld]);
  const isUrl = source.startsWith('http');
  return (
    <p className={`text-[11px] mt-2 ${old ? 'text-red-500' : 'text-gray-500'}`}>
      {tr({ ps: 'تصدیق شوې نېټه:', ur: 'تصدیق کی تاریخ:', en: 'Checked:' })} <span dir="ltr">{date}</span>
      {old && <> {tr({ ps: '(له یو کال زیات زوړ، ښايي بدل شوی وي)', ur: '(ایک سال سے پرانا، ممکن ہے بدل گیا ہو)', en: '(over a year ago, may be out of date)' })}</>}
      {' · '}{tr({ ps: 'سرچینه:', ur: 'ماخذ:', en: 'Source:' })}{' '}
      {isUrl
        ? <a lang="en" dir="ltr" className="underline" href={source} target="_blank" rel="noopener noreferrer">{new URL(source).hostname}</a>
        : <span>{source}</span>}
    </p>
  );
}
