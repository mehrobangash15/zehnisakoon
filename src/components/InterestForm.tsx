'use client';

import { useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import { INTEREST_FORM_ENDPOINT } from '@/lib/site-config';

type Role = 'support' | 'professional' | 'partner';

const ROLES: { id: Role; label: L }[] = [
  { id: 'support', label: { ps: 'زه د ځان یا کورنۍ لپاره مرسته غواړم', ur: 'مجھے اپنے یا گھر والوں کے لیے مدد چاہیے', en: 'I want support for myself or my family' } },
  { id: 'professional', label: { ps: 'زه رواني پوه یا رواني ډاکټر یم', ur: 'میں سائیکالوجسٹ یا سائیکاٹرسٹ ہوں', en: 'I am a psychologist or psychiatrist' } },
  { id: 'partner', label: { ps: 'زه د یوې ادارې یا شریک په توګه علاقه لرم', ur: 'میں کسی ادارے یا شراکت دار کی طرف سے ہوں', en: 'I represent an organisation or partner' } },
];

const INPUT = 'w-full rounded-2xl border p-3 bg-white';

/** "Coming soon: register your interest" form for the professional-support service. Nothing is stored on the device. */
export default function InterestForm() {
  const { tr } = useLanguage();
  const [role, setRole] = useState<Role>('support');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const live = INTEREST_FORM_ENDPOINT !== '';

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!live) return;
    const data = new FormData(e.currentTarget);
    data.set('role', role);
    setState('sending');
    try {
      const res = await fetch(INTEREST_FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
    } catch {
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <div role="status" data-testid="interest-sent" className="rounded-2xl bg-[#edf3eb] p-4 text-gray-800">
        {tr({ ps: 'مننه! ستاسو علاقه ثبت شوه. کله چې خدمت پیل شي، له تاسو سره به اړیکه ونیسو.', ur: 'شکریہ! آپ کی دلچسپی درج ہو گئی۔ سروس شروع ہونے پر ہم آپ سے رابطہ کریں گے۔', en: 'Thank you! Your interest is registered. We will contact you when the service opens.' })}
      </div>
    );
  }

  return (
    <form onSubmit={submit} data-testid="interest-form" className="space-y-4">
      <fieldset>
        <legend className="font-semibold text-gray-800 mb-2">{tr({ ps: 'تاسو څوک یاست؟', ur: 'آپ کون ہیں؟', en: 'Who are you?' })}</legend>
        <div className="space-y-2">
          {ROLES.map((r) => (
            <label key={r.id} className="flex items-center gap-3 rounded-2xl border bg-white px-3 py-2 min-h-[44px]">
              <input type="radio" name="role-choice" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} data-testid={`interest-role-${r.id}`} />
              <span>{tr(r.label)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <span className="block text-gray-700 mb-1">{tr({ ps: 'نوم (اختیاري)', ur: 'نام (اختیاری)', en: 'Name (optional)' })}</span>
        <input name="name" autoComplete="name" maxLength={80} className={INPUT} />
      </label>
      <label className="block">
        <span className="block text-gray-700 mb-1">{tr({ ps: 'برېښنالیک یا د تلیفون شمېره', ur: 'ای میل یا فون نمبر', en: 'Email or phone number' })}</span>
        <input name="contact" required maxLength={100} data-testid="interest-contact" dir="ltr" className={INPUT} />
      </label>
      <label className="block">
        <span className="block text-gray-700 mb-1">{tr({ ps: 'ولسوالي (اختیاري)', ur: 'ضلع (اختیاری)', en: 'District (optional)' })}</span>
        <input name="district" maxLength={60} className={INPUT} />
      </label>
      {role !== 'support' && (
        <label className="block">
          <span className="block text-gray-700 mb-1">{tr({ ps: 'لنډ یادښت (اختیاري)', ur: 'مختصر پیغام (اختیاری)', en: 'Short note (optional)' })}</span>
          <textarea name="note" rows={3} maxLength={400} className={INPUT} />
        </label>
      )}
      <p className="text-sm text-gray-600 leading-relaxed">{tr({
        ps: 'دلته د خپلې روغتیا جزییات مه لیکئ. دا فورمه بېړنۍ مرستې لپاره نه ده: په بېړني حالت کې ۱۱۲۲ ته زنګ ووهئ.',
        ur: 'یہاں اپنی صحت کی تفصیل نہ لکھیں۔ یہ فارم فوری مدد کے لیے نہیں: ایمرجنسی میں ۱۱۲۲ پر کال کریں۔',
        en: 'Please do not write health details here. This form is not for urgent help: in an emergency, call 1122.',
      })}</p>
      <label className="flex items-start gap-3">
        <input type="checkbox" name="consent" value="yes" required className="mt-1" data-testid="interest-consent" />
        <span className="text-sm text-gray-700">{tr({ ps: 'زه موافق یم چې ذهني سکون د دې خدمت په اړه له ما سره اړیکه ونیسي.', ur: 'میں متفق ہوں کہ ذہنی سکون اس سروس کے بارے میں مجھ سے رابطہ کرے۔', en: 'I agree that ZehniSakoon may contact me about this service.' })}</span>
      </label>
      {state === 'error' && <p role="alert" className="text-sm text-[#9a3b2a]">{tr({ ps: 'ونه لېږل شو. انټرنېټ وګورئ او بیا هڅه وکړئ.', ur: 'بھیجا نہیں جا سکا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔', en: 'It could not be sent. Check your internet and try again.' })}</p>}
      {live ? (
        <button type="submit" disabled={state === 'sending'} data-testid="interest-submit" className="bg-ocean-700 text-white rounded-full px-6 py-3 font-bold min-h-[44px] disabled:opacity-60">
          {state === 'sending' ? tr({ ps: 'لېږل کېږي…', ur: 'بھیجا جا رہا ہے…', en: 'Sending…' }) : tr({ ps: 'علاقه ثبت کړئ', ur: 'دلچسپی درج کریں', en: 'Register interest' })}
        </button>
      ) : (
        <p data-testid="interest-not-live" className="rounded-2xl bg-sunset-50 border border-sunset-200 p-3 text-sm text-gray-700">{tr({ ps: 'نوم لیکنه به ژر پرانیستل شي. مهرباني وکړئ وروسته بیا راشئ.', ur: 'رجسٹریشن جلد کھلے گی۔ براہِ کرم بعد میں دوبارہ دیکھیں۔', en: 'Sign-ups open very soon. Please check back shortly.' })}</p>
      )}
    </form>
  );
}
