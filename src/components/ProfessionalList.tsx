'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { PROFESSIONALS, Professional } from '@/data/professionals';
import { DISTRICTS } from '@/data/directory';

const ROLE = {
  psychiatrist: { ps: 'رواني ډاکټر', ur: 'سائیکاٹرسٹ', en: 'Psychiatrist' },
  'clinical-psychologist': { ps: 'کلینیکي رواني پوه', ur: 'کلینیکل سائیکالوجسٹ', en: 'Clinical psychologist' },
  counsellor: { ps: 'مشاور', ur: 'کاؤنسلر', en: 'Counsellor' },
};

// Renders nothing until verified professionals exist in src/data/professionals.ts.
export default function ProfessionalList({ items = PROFESSIONALS }: { items?: Professional[] }) {
  const { tr } = useLanguage();
  const [female, setFemale] = useState(false);
  const [online, setOnline] = useState(false);
  const [district, setDistrict] = useState('');
  if (items.length === 0) return null;
  const shown = items.filter((p) => (!female || p.gender === 'female') && (!online || p.modes.includes('online')) && (!district || p.district === district));
  const dName = (id: string) => DISTRICTS.find((d) => d.id === id)?.name;

  return (
    <section className="mb-6">
      <div className="flex flex-wrap gap-2 mb-3">
        <button aria-pressed={female} onClick={() => setFemale(!female)} className={`rounded-full px-3 py-1.5 text-sm border ${female ? 'bg-ocean-700 text-white' : 'bg-white'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}>{tr({ ps: 'ښځینه ماهره', ur: 'خاتون ماہر', en: 'Female professional' })}</button>
        <button aria-pressed={online} onClick={() => setOnline(!online)} className={`rounded-full px-3 py-1.5 text-sm border ${online ? 'bg-ocean-700 text-white' : 'bg-white'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}>{tr({ ps: 'آنلاین', ur: 'آن لائن', en: 'Online' })}</button>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} aria-label={tr({ ps: 'ولسوالۍ', ur: 'ضلع', en: 'District' })} className="rounded-full px-3 py-1.5 text-sm border bg-white">
          <option value="">{tr({ ps: 'ټولې ولسوالۍ', ur: 'تمام اضلاع', en: 'All districts' })}</option>
          {DISTRICTS.map((d) => <option key={d.id} value={d.id}>{tr(d.name)}</option>)}
        </select>
      </div>
      <div className="space-y-3">
        {shown.map((p) => (
          <div key={p.id} className="glass-card rounded-2xl p-4">
            <h3 className="font-bold text-gray-800">{tr(p.name)}</h3>
            <p className="text-sm text-gray-600">{tr(ROLE[p.role])} · {dName(p.district) ? tr(dName(p.district)!) : p.district}</p>
            {p.place && <p className="text-sm text-gray-600">{tr(p.place)}</p>}
            <p className="text-sm text-gray-600">{tr({ ps: 'وختونه:', ur: 'اوقات:', en: 'Hours:' })} {p.hours ? tr(p.hours) : tr({ ps: 'نه دي ورکړل شوي', ur: 'فراہم نہیں', en: 'Not provided' })}</p>
            <p className="text-sm text-gray-600">{tr({ ps: 'فیس:', ur: 'فیس:', en: 'Fee:' })} {p.fee ? tr(p.fee) : tr({ ps: 'نه ده ورکړل شوې', ur: 'فراہم نہیں', en: 'Not provided' })}</p>
            {p.contact && <p className="text-sm font-semibold text-ocean-700 mt-1" dir="ltr">{p.contact}</p>}
            <p className="text-[11px] text-gray-500 mt-2" dir="ltr">Registration {p.registration} · verified {p.verifiedOn}</p>
          </div>
        ))}
        {shown.length === 0 && <p className="text-gray-600">{tr({ ps: 'د دې انتخاب لپاره څوک نشته.', ur: 'اس انتخاب کے لیے کوئی نہیں ملا۔', en: 'No one matches this choice.' })}</p>}
      </div>
    </section>
  );
}
