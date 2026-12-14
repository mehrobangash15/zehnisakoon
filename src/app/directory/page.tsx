'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icon';
import { DISTRICTS, SERVICES, servicesIn } from '@/data/directory';
import { readJSON, writeJSON } from '@/lib/storage';

// No location permission: the person picks their district by hand.
// The choice is remembered on this device only.
const KEY = 'zs-district';

function isOld(date: string) {
  return Date.now() - new Date(date).getTime() > 365 * 24 * 3600 * 1000;
}

export default function DirectoryPage() {
  const { tr, dir } = useLanguage();
  const [district, setDistrict] = useState('');
  useEffect(() => { setDistrict(readJSON<string>(KEY, '')); }, []);
  const choose = (d: string) => { setDistrict(d); writeJSON(KEY, d); };
  const list = district ? servicesIn(district) : [];
  const withListings = new Set(SERVICES.map((s) => s.district));

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د ولسوالۍ له مخې خدمتونه', ur: 'ضلع وار سروسز', en: 'Services by district' }} backHref="/support" />
      <p className="text-gray-600 leading-relaxed mb-4">
        {tr({
          ps: 'خپله ولسوالۍ وټاکئ. موږ یوازې هغه خدمتونه ښیو چې له باوري سرچینې مو تصدیق کړي. موږ ستاسو ځای نه غواړو.',
          ur: 'اپنا ضلع منتخب کریں۔ ہم صرف وہ سروسز دکھاتے ہیں جن کی ہم نے قابلِ اعتماد ذریعے سے تصدیق کی ہے۔ ہم آپ کی لوکیشن نہیں مانگتے۔',
          en: 'Choose your district. We only show services we have confirmed from a trusted source. We never ask for your location.',
        })}
      </p>

      <label className="block font-bold text-ocean-700 mb-2" htmlFor="district">{tr({ ps: 'ولسوالۍ', ur: 'ضلع', en: 'District' })}</label>
      <select id="district" value={district} onChange={(e) => choose(e.target.value)} className="w-full rounded-2xl border border-[#dcebe2] bg-white px-4 py-3 mb-6">
        <option value="">{tr({ ps: 'یوه ولسوالۍ وټاکئ', ur: 'ضلع منتخب کریں', en: 'Select a district' })}</option>
        {DISTRICTS.map((d) => (
          <option key={d.id} value={d.id}>{tr(d.name)}{withListings.has(d.id) ? ' ✓' : ''}</option>
        ))}
      </select>

      {district && list.length === 0 && (
        <div className="glass-card rounded-2xl p-4 mb-6 text-gray-700 leading-relaxed" data-testid="no-listing">
          <p className="font-bold mb-1">{tr({ ps: 'لا تر اوسه تصدیق شوی لیست نشته', ur: 'ابھی کوئی تصدیق شدہ فہرست نہیں', en: 'No verified listing yet' })}</p>
          <p>{tr({
            ps: 'د دې ولسوالۍ لپاره موږ لا خدمتونه نه دي تصدیق کړي. د ولسوالۍ مرکزي روغتون (DHQ) ته لاړ شئ او د رواني روغتیا یا عمومي OPD پوښتنه وکړئ. په بیړني حالت کې ۱۱۲۲.',
            ur: 'اس ضلع کی سروسز کی ہم نے ابھی تصدیق نہیں کی۔ ضلعی ہیڈکوارٹر ہسپتال (DHQ) جائیں اور نفسیات یا جنرل او پی ڈی کا پوچھیں۔ ہنگامی حالت میں ۱۱۲۲۔',
            en: 'We have not verified services for this district yet. Visit your District Headquarters (DHQ) hospital and ask for the psychiatry or general outpatient clinic. In an emergency, call 1122.',
          })}</p>
          <a href="tel:1122" className="inline-flex items-center gap-2 mt-3 rounded-2xl bg-red-500 text-white px-4 py-2 font-bold"><Icon name="phone" className="w-4 h-4" /><span dir="ltr">1122</span></a>
        </div>
      )}

      <div className="space-y-3">
        {list.map((s) => (
          <div key={s.id} className="glass-card rounded-2xl p-4">
            <h2 className="font-bold text-gray-800">{tr(s.name)}</h2>
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">{tr(s.services)}</p>
            <p className="text-sm text-gray-600 mt-1">
              <b>{tr({ ps: 'وختونه:', ur: 'اوقات:', en: 'Hours:' })}</b>{' '}
              {s.hours ? tr(s.hours) : tr({ ps: 'نه دي خپاره شوي', ur: 'شائع نہیں', en: 'Not published' })}
            </p>
            {s.address && <p className="text-sm text-gray-600 mt-1"><b>{tr({ ps: 'پته:', ur: 'پتہ:', en: 'Address:' })}</b> {tr(s.address)}</p>}
            {s.phone ? (
              <div className="mt-3">
                <a href={`tel:${s.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-2xl bg-ocean-700 text-white px-4 py-2 font-bold"><Icon name="phone" className="w-4 h-4" /><span dir="ltr">{s.phone}</span></a>
                {s.phoneNote && <p className="text-xs text-gray-500 mt-1">{tr(s.phoneNote)}</p>}
              </div>
            ) : (
              <p className="text-xs text-gray-500 mt-2">{tr({ ps: 'د ټیلیفون شمېره نه ده خپره شوې. مستقیم روغتون ته لاړ شئ.', ur: 'فون نمبر شائع نہیں ہوا۔ براہِ راست ہسپتال جائیں۔', en: 'No phone number published. Visit the hospital directly.' })}</p>
            )}
            <p className={`text-[11px] mt-2 ${isOld(s.lastChecked) ? 'text-red-500' : 'text-gray-500'}`} dir="ltr">
              Checked {s.lastChecked}{isOld(s.lastChecked) ? ' (over a year ago, may be out of date)' : ''} ·{' '}
              <a className="underline" href={s.source} target="_blank" rel="noopener noreferrer">{new URL(s.source).hostname}</a>
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-8 leading-relaxed">
        {tr({
          ps: 'نوي خدمتونه یوازې له تصدیق وروسته زیاتیږي. له تګ مخکې وختونه وګورئ. ✓ هغه ولسوالۍ ښیي چې تصدیق شوي خدمتونه لري.',
          ur: 'نئی سروسز صرف تصدیق کے بعد شامل کی جاتی ہیں۔ جانے سے پہلے اوقات معلوم کر لیں۔ ✓ ان اضلاع کو ظاہر کرتا ہے جن میں تصدیق شدہ سروسز ہیں۔',
          en: 'New services are added only after they are confirmed. Check opening times before you travel. ✓ marks districts with verified services.',
        })}
      </p>
    </div>
  );
}
