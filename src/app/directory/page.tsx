'use client';

import { useEffect, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icon';
import CheckedLine from '@/components/CheckedLine';
import HelplineCard from '@/components/HelplineCard';
import { DISTRICTS, PRIORITY_DISTRICTS, SERVICES, servicesIn, DHQ_PSYCHOLOGIST_NOTE, ServiceTag, Service } from '@/data/directory';
import { helpline } from '@/data/helplines';
import { readJSON, writeJSON } from '@/lib/storage';

// No location permission: the person picks their district by hand.
// The choice is remembered on this device only.
const KEY = 'zs-district';

const FILTERS: { id: ServiceTag; label: L }[] = [
  { id: 'government', label: { ps: 'دولتي روغتونونه', ur: 'سرکاری ہسپتال', en: 'Government hospitals' } },
  { id: 'psychiatry-dept', label: { ps: 'رواني څانګې', ur: 'شعبہ نفسیات', en: 'Psychiatry departments' } },
  { id: 'psychologists', label: { ps: 'سایکالوجسټان', ur: 'ماہرینِ نفسیات (سائیکالوجسٹ)', en: 'Psychologists' } },
  { id: 'psychiatrists', label: { ps: 'رواني ډاکټران', ur: 'سائیکاٹرسٹ', en: 'Psychiatrists' } },
  { id: 'counselling', label: { ps: 'د مشورې ادارې', ur: 'کاؤنسلنگ ادارے', en: 'Counselling organisations' } },
  { id: 'women', label: { ps: 'د ښځو ملاتړ', ur: 'خواتین کی مدد', en: 'Women’s support' } },
  { id: 'emergency', label: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency support' } },
];

/** Helplines that work in every district, mapped to the filters they belong to. */
const PROVINCE_WIDE: { id: string; tags: ServiceTag[] }[] = [
  { id: 'rescue', tags: ['emergency'] },
  { id: 'rozan', tags: ['counselling'] },
  { id: 'bolo', tags: ['women', 'counselling'] },
];

const VERIFICATION: Record<Service['verification'], L> = {
  official: { ps: 'د روغتون یا حکومت له رسمي پاڼې', ur: 'ہسپتال یا حکومت کی سرکاری ویب سائٹ سے', en: 'From the hospital’s or government’s own website' },
  news: { ps: 'یوازې د خبري راپور له مخې. له تګ مخکې زنګ ووهئ.', ur: 'صرف خبری رپورٹ کے مطابق۔ جانے سے پہلے تصدیق کریں۔', en: 'From a news report only. Please confirm before you travel.' },
  partial: { ps: 'خدمت تصدیق شوی، خو دقیق ځای یا اړیکه لا تصدیق ته اړتیا لري.', ur: 'سروس کی تصدیق ہو چکی ہے، لیکن صحیح جگہ یا رابطہ ابھی تصدیق طلب ہے۔', en: 'Service confirmed, but the exact location or contact still needs confirming.' },
};

export default function DirectoryPage() {
  const { tr, dir } = useLanguage();
  const [district, setDistrict] = useState('');
  const [filter, setFilter] = useState<ServiceTag | ''>('');
  useEffect(() => { setDistrict(readJSON<string>(KEY, '')); }, []);
  const choose = (d: string) => { setDistrict(d); writeJSON(KEY, d); };

  const all = district ? servicesIn(district) : [];
  const list = filter ? all.filter((s) => s.tags.includes(filter)) : all;
  const wide = PROVINCE_WIDE.filter((p) => !filter || p.tags.includes(filter)).map((p) => helpline(p.id));
  const withListings = new Set(SERVICES.map((s) => s.district));
  const priority = DISTRICTS.filter((d) => PRIORITY_DISTRICTS.includes(d.id));
  const others = DISTRICTS.filter((d) => !PRIORITY_DISTRICTS.includes(d.id));
  const option = (d: { id: string; name: L }) => (
    <option key={d.id} value={d.id}>{tr(d.name)}{withListings.has(d.id) ? ' ✓' : ''}</option>
  );

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د ولسوالۍ له مخې خدمتونه', ur: 'ضلع وار سروسز', en: 'Services by district' }} backHref="/support" icon="map" />
      <p className="text-gray-600 leading-relaxed mb-4">
        {tr({
          ps: 'خپله ولسوالۍ وټاکئ. موږ یوازې هغه خدمتونه ښیو چې له باوري سرچینې مو تصدیق کړي. موږ ستاسو ځای (لوکیشن) نه غواړو.',
          ur: 'اپنا ضلع منتخب کریں۔ ہم صرف وہ سروسز دکھاتے ہیں جن کی ہم نے قابلِ اعتماد ذریعے سے تصدیق کی ہے۔ ہم آپ کی لوکیشن نہیں مانگتے۔',
          en: 'Choose your district. We only show services we have confirmed from a trusted source. We never ask for your location.',
        })}
      </p>

      <label className="block font-bold text-ocean-700 mb-2" htmlFor="district">{tr({ ps: 'ولسوالۍ', ur: 'ضلع', en: 'District' })}</label>
      <select id="district" data-testid="district-select" value={district} onChange={(e) => choose(e.target.value)} className="w-full rounded-2xl border border-[#e4e6dd] bg-white px-4 py-3 mb-4">
        <option value="">{tr({ ps: 'یوه ولسوالۍ وټاکئ', ur: 'ضلع منتخب کریں', en: 'Select a district' })}</option>
        <optgroup label={tr({ ps: 'لومړنۍ ولسوالۍ', ur: 'پہلے مرحلے کے اضلاع', en: 'First-phase districts' })}>{priority.map(option)}</optgroup>
        <optgroup label={tr({ ps: 'نورې ولسوالۍ', ur: 'دیگر اضلاع', en: 'Other districts' })}>{others.map(option)}</optgroup>
      </select>

      {district && (
        <div className="mb-5" role="group" aria-label={tr({ ps: 'د خدمت ډول', ur: 'سروس کی قسم', en: 'Type of service' })}>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setFilter('')} aria-pressed={filter === ''} className={`rounded-full px-3.5 py-2 text-sm font-semibold border ${filter === '' ? 'bg-ocean-700 text-white border-ocean-700' : 'bg-white text-ocean-700 border-[#e4e6dd]'}`}>
              {tr({ ps: 'ټول', ur: 'سب', en: 'All' })}
            </button>
            {FILTERS.map((f) => (
              <button key={f.id} data-testid={`filter-${f.id}`} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold border ${filter === f.id ? 'bg-ocean-700 text-white border-ocean-700' : 'bg-white text-ocean-700 border-[#e4e6dd]'}`}>
                {tr(f.label)}
              </button>
            ))}
          </div>
        </div>
      )}

      {district && all.length === 0 && (
        <div className="glass-card rounded-2xl p-4 mb-4 text-gray-700 leading-relaxed" data-testid="no-listing">
          <p className="font-bold mb-1">{tr({ ps: 'لا تر اوسه تصدیق شوی لیست نشته', ur: 'ابھی کوئی تصدیق شدہ فہرست نہیں', en: 'No verified listing yet' })}</p>
          <p>{tr({
            ps: 'د دې ولسوالۍ د روغتونونو تصدیق شوي معلومات لا نشته. موږ نه غواړو ناسم معلومات درکړو. تر هغه وخته د ولسوالۍ مرکزي روغتون (DHQ) ته لاړ شئ، یا لاندې هغه شمېرې وکاروئ چې په ټول صوبه کې کار کوي.',
            ur: 'اس ضلع کے ہسپتالوں کی تصدیق شدہ معلومات ابھی دستیاب نہیں۔ ہم آپ کو غلط معلومات نہیں دینا چاہتے۔ تب تک ضلعی ہیڈکوارٹر ہسپتال (DHQ) جائیں، یا نیچے دیے گئے صوبہ بھر کے نمبر استعمال کریں۔',
            en: 'Verified information about hospitals in this district is not yet available, and we would rather show nothing than something wrong. Meanwhile, visit your District Headquarters (DHQ) hospital, or use the province-wide numbers below.',
          })}</p>
        </div>
      )}

      {district && all.length > 0 && list.length === 0 && (
        <p className="glass-card rounded-2xl p-4 mb-4 text-gray-700" data-testid="no-filter-match">
          {tr({ ps: 'په دې ولسوالۍ کې د دې ډول تصدیق شوی خدمت نشته.', ur: 'اس ضلع میں اس قسم کی کوئی تصدیق شدہ سروس نہیں۔', en: 'No verified service of this type in this district yet.' })}
        </p>
      )}

      <div className="space-y-3">
        {list.map((s) => (
          <div key={s.id} className="glass-card rounded-2xl p-4" data-testid="service">
            <h2 className="font-bold text-gray-800">{tr(s.name)}</h2>
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">{tr(s.services)}</p>
            <dl className="text-sm text-gray-600 mt-2 grid grid-cols-[auto_1fr] gap-x-2 gap-y-1">
              <dt className="font-bold">{tr({ ps: 'ولسوالۍ:', ur: 'ضلع:', en: 'District:' })}</dt>
              <dd>{tr(DISTRICTS.find((d) => d.id === s.district)!.name)}</dd>
              <dt className="font-bold">{tr({ ps: 'پته:', ur: 'پتہ:', en: 'Address:' })}</dt>
              <dd>{s.address ? tr(s.address) : tr({ ps: 'نه ده خپره شوې', ur: 'شائع نہیں', en: 'Not published' })}</dd>
              <dt className="font-bold">{tr({ ps: 'وختونه:', ur: 'اوقات:', en: 'Hours:' })}</dt>
              <dd>{s.hours ? tr(s.hours) : tr({ ps: 'نه دي خپاره شوي', ur: 'شائع نہیں', en: 'Not published' })}</dd>
              <dt className="font-bold">{tr({ ps: 'ښځینه ماهرانې:', ur: 'خاتون ماہرین:', en: 'Female professionals:' })}</dt>
              <dd>{s.femaleStaff ? tr(s.femaleStaff) : tr({ ps: 'نه دي تصدیق شوي', ur: 'تصدیق نہیں ہوئی', en: 'Not verified' })}</dd>
              <dt className="font-bold">{tr({ ps: 'رجوع:', ur: 'ریفرل:', en: 'Referral:' })}</dt>
              <dd>{s.referral ? tr(s.referral) : tr({ ps: 'نه ده خپره شوې. وپوښتئ چې د ډاکټر لیک ته اړتیا شته که نه.', ur: 'شائع نہیں۔ پوچھ لیں کہ ڈاکٹر کی پرچی ضروری ہے یا نہیں۔', en: 'Not published. Ask whether a doctor’s referral is needed.' })}</dd>
            </dl>
            {s.phone ? (
              <div className="mt-3">
                <a href={`tel:${s.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-full bg-ocean-700 text-white px-4 py-2 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"><Icon name="phone" className="w-4 h-4" /><span dir="ltr">{s.phone}</span></a>
                {s.phoneNote && <p className="text-xs text-gray-500 mt-1">{tr(s.phoneNote)}</p>}
              </div>
            ) : (
              <p className="text-xs text-gray-500 mt-2">{tr({ ps: 'د ټیلیفون شمېره نه ده خپره شوې. مستقیم روغتون ته لاړ شئ.', ur: 'فون نمبر شائع نہیں ہوا۔ براہِ راست ہسپتال جائیں۔', en: 'No phone number published. Visit the hospital directly.' })}</p>
            )}
            <p className={`text-[11px] mt-2 ${s.verification === 'official' ? 'text-gray-500' : 'text-[#7a4a12] font-semibold'}`}>{tr(VERIFICATION[s.verification])}</p>
            <CheckedLine date={s.lastChecked} source={s.source} warnIfOld />
          </div>
        ))}
      </div>

      {district && (
        <>
          <div className="rounded-2xl bg-lavender-50 border border-[#e4e6dd] p-4 mt-5 text-sm text-gray-700 leading-relaxed" data-testid="dhq-note">
            <p className="font-bold text-ocean-700 mb-1">{tr({ ps: 'د ولسوالۍ مرکزي روغتون (DHQ)', ur: 'ضلعی ہیڈکوارٹر ہسپتال (DHQ)', en: 'Your District Headquarters (DHQ) hospital' })}</p>
            <p>{tr(DHQ_PSYCHOLOGIST_NOTE.text)}</p>
            <CheckedLine date={DHQ_PSYCHOLOGIST_NOTE.lastChecked} source={DHQ_PSYCHOLOGIST_NOTE.source} />
          </div>

          {wide.length > 0 && (
            <section className="mt-6">
              <h2 className="text-lg font-bold text-ocean-700 mb-2">{tr({ ps: 'په هره ولسوالۍ کې', ur: 'ہر ضلع میں دستیاب', en: 'Available in every district' })}</h2>
              <div className="space-y-2">{wide.map((h) => <HelplineCard key={h.id} h={h} />)}</div>
            </section>
          )}
        </>
      )}

      <p className="text-xs text-gray-500 mt-8 leading-relaxed">
        {tr({
          ps: 'نوي خدمتونه یوازې له تصدیق وروسته زیاتیږي. له تګ مخکې وختونه وګورئ. ✓ هغه ولسوالۍ ښیي چې تصدیق شوي خدمتونه لري. که کوم معلومات ناسم وي، موږ ته یې ووایاست.',
          ur: 'نئی سروسز صرف تصدیق کے بعد شامل کی جاتی ہیں۔ جانے سے پہلے اوقات معلوم کر لیں۔ ✓ ان اضلاع کو ظاہر کرتا ہے جن میں تصدیق شدہ سروسز ہیں۔ اگر کوئی معلومات غلط ہو تو ہمیں بتائیں۔',
          en: 'New services are added only after they are confirmed. Check opening times before you travel. ✓ marks districts with verified services. If anything here is wrong, please tell us.',
        })}
      </p>
    </div>
  );
}
