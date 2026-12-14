'use client';

import { useLanguage, L } from '@/lib/LanguageContext';

export type ProseSection = { heading: L; body: L };

/** Simple trilingual long-form page body. Lines starting with "• " become bullets. */
export default function Prose({ sections }: { sections: ProseSection[] }) {
  const { tr } = useLanguage();
  return (
    <div className="space-y-4">
      {sections.map((s, i) => (
        <section key={i} className="glass-card rounded-2xl p-5">
          <h2 className="text-lg font-bold text-ocean-700 mb-2">{tr(s.heading)}</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">{tr(s.body)}</p>
        </section>
      ))}
    </div>
  );
}
