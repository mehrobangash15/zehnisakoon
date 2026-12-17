'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import Icon from './Icon';
import { helpline } from '@/data/helplines';
import {
  FEELINGS, LEVELS, SAFETY_Q, Feeling, Level, Remedy,
  feelingById, matchText, needsSafetyQuestion, remedyFor,
} from '@/data/helper';

type HRef = React.RefObject<HTMLHeadingElement | null>;

function Heading({ hRef, tone = 'text-ocean-700', children }: { hRef: HRef; tone?: string; children: React.ReactNode }) {
  return <h3 ref={hRef} tabIndex={-1} className={`text-2xl sm:text-[1.9rem] leading-tight font-bold outline-none ${tone}`} data-testid="helper-question">{children}</h3>;
}

type Step = 'feel' | 'pick' | 'level' | 'safety' | 'result' | 'crisis';

/**
 * "How are you feeling right now?" Two taps from the home page to one remedy.
 * Fixed rules from src/data/helper.ts: nothing is saved or sent anywhere.
 */
export default function GuidedHelper() {
  const { tr, t } = useLanguage();
  const [step, setStep] = useState<Step>('feel');
  const [feeling, setFeeling] = useState<Feeling | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [text, setText] = useState('');
  const [noMatch, setNoMatch] = useState(false);
  const [options, setOptions] = useState<Feeling[]>([]);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const first = useRef(true);

  // Move focus to the new question so screen readers and keyboards follow along
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.closest('section')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [step]);

  function chooseFeeling(f: Feeling) { setFeeling(f); setLevel(null); setStep('level'); }
  function chooseLevel(l: Level) {
    setLevel(l);
    setStep(feeling && needsSafetyQuestion(feeling.id, l) ? 'safety' : 'result');
  }
  function submitText(e: React.FormEvent) {
    e.preventDefault();
    const m = matchText(text);
    if (m.type === 'crisis') { setStep('crisis'); return; }
    if (m.type === 'none') { setNoMatch(true); return; }
    const list = m.ids.map((id) => feelingById(id)!);
    if (list.length === 1) chooseFeeling(list[0]);
    else { setOptions(list); setStep('pick'); }
  }
  function restart() { setStep('feel'); setFeeling(null); setLevel(null); setText(''); setNoMatch(false); setOptions([]); }

  const choice = 'min-h-[3.25rem] w-full text-start rounded-2xl border border-[#d5e0d2] bg-[#EDF3EB] hover:bg-[#e3ede0] px-4 py-3 font-semibold text-[#263A32] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#245C48]';
  const backBtn = (to: Step, label: L = { ps: 'شاته', ur: 'واپس', en: 'Back' }) => (
    <button type="button" onClick={() => setStep(to)} className="btn btn-ghost !px-2 text-sm" data-testid="helper-back">
      <Icon name="arrow" className="w-4 h-4 rotate-180 rtl:rotate-0" />{tr(label)}
    </button>
  );

  return (
    <div className="rounded-[1.75rem] bg-white border border-[#e4e6dd] shadow-[var(--zs-shadow-md)] p-5 sm:p-8" data-testid="guided-helper" data-step={step}>
      {step === 'feel' && (
        <div className="space-y-5">
          <Heading hRef={headingRef}>{tr({ ps: 'همدا اوس څنګه احساس کوئ؟', ur: 'آپ اس وقت کیسا محسوس کر رہے ہیں؟', en: 'How are you feeling right now?' })}</Heading>
          <p className="text-gray-600 leading-relaxed">{tr({ ps: 'یو وټاکئ. موږ به مو مستقیم یو داسې شي ته بوځو چې مرسته کولی شي.', ur: 'ایک چنیں۔ ہم آپ کو سیدھا ایک ایسی چیز تک لے جائیں گے جو مدد کر سکتی ہے۔', en: 'Tap one. We will take you straight to one thing that can help.' })}</p>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5" role="group" aria-label={tr({ ps: 'احساسات', ur: 'احساسات', en: 'Feelings' })}>
            {FEELINGS.map((f) => (
              <button key={f.id} type="button" onClick={() => chooseFeeling(f)} className={`${choice} inline-flex items-center gap-2.5`} data-testid={`feel-${f.id}`}>
                <Icon name={f.icon} className="w-5 h-5 shrink-0 text-calm-600" />{tr(f.label)}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setStep('crisis')} className="min-h-[3.25rem] w-full text-start rounded-2xl border border-red-200 bg-red-50 hover:bg-red-100 px-4 py-3 font-semibold text-red-800 inline-flex items-center gap-2.5" data-testid="feel-unsafe">
            <Icon name="shield" className="w-5 h-5 shrink-0" />{tr({ ps: 'زه خوندي نه یم / ځان ته د زیان رسولو فکرونه راځي', ur: 'میں محفوظ نہیں ہوں / خود کو نقصان پہنچانے کے خیال آ رہے ہیں', en: 'I don’t feel safe / I’m thinking of hurting myself' })}
          </button>
          <form onSubmit={submitText} className="space-y-2" data-testid="helper-text-form">
            <label htmlFor="helper-text" className="block text-sm font-semibold text-gray-700">{tr({ ps: 'یا یې په خپلو ټکو کې ووایاست', ur: 'یا اپنے الفاظ میں بتائیں', en: 'Or say it in your own words' })}</label>
            <div className="flex gap-2">
              <input id="helper-text" value={text} maxLength={300} autoComplete="off"
                onChange={(e) => { setText(e.target.value); setNoMatch(false); }}
                placeholder={tr({ ps: 'لکه: سبا ازموینه ده، خوب نه راځي', ur: 'مثلاً: کل امتحان ہے، نیند نہیں آ رہی', en: 'e.g. exam tomorrow, can’t sleep' })}
                className="flex-1 min-w-0 h-12 rounded-2xl border border-[#cfd8cc] bg-white px-4 text-base focus:outline-2 focus:outline-[#6C9C91]" />
              <button type="submit" className="btn btn-primary !px-5" data-testid="helper-go">{tr({ ps: 'ولاړ شئ', ur: 'آگے', en: 'Go' })}</button>
            </div>
            <p className="text-xs text-gray-600 inline-flex items-center gap-1.5"><Icon name="lock" className="w-3.5 h-3.5" />{tr({ ps: 'ستاسو لیکنه نه ساتل کېږي او هېچا ته نه لېږل کېږي.', ur: 'آپ کا لکھا ہوا نہ محفوظ ہوتا ہے نہ کسی کو بھیجا جاتا ہے۔', en: 'What you type is not saved and never sent anywhere.' })}</p>
            {noMatch && (
              <p className="text-sm text-[#7a4d00]" role="status" data-testid="helper-nomatch">{tr({ ps: 'پوه نه شوم. لطفاً هغه احساس وټاکئ چې تاسو ته نږدې دی.', ur: 'میں سمجھ نہیں سکا۔ براہِ کرم وہ احساس چنیں جو آپ کے قریب ہو۔', en: 'I didn’t catch that. Please tap the feeling closest to yours.' })}</p>
            )}
          </form>
        </div>
      )}

      {step === 'pick' && (
        <div className="space-y-5">
          <Heading hRef={headingRef}>{tr({ ps: 'کوم یو تاسو ته نږدې دی؟', ur: 'ان میں سے کون سا آپ کے قریب ہے؟', en: 'Which one is closest?' })}</Heading>
          <div className="grid sm:grid-cols-3 gap-2.5">
            {options.map((f) => (
              <button key={f.id} type="button" onClick={() => chooseFeeling(f)} className={`${choice} inline-flex items-center gap-2.5`} data-testid={`feel-${f.id}`}>
                <Icon name={f.icon} className="w-5 h-5 shrink-0 text-calm-600" />{tr(f.label)}
              </button>
            ))}
          </div>
          {backBtn('feel')}
        </div>
      )}

      {step === 'level' && feeling && (
        <div className="space-y-5">
          <p className="eyebrow">{tr(feeling.label)}</p>
          <Heading hRef={headingRef}>{tr({ ps: 'څومره زیات دی؟', ur: 'یہ کتنا شدید ہے؟', en: 'How strong is it?' })}</Heading>
          <div className="grid sm:grid-cols-3 gap-2.5">
            {LEVELS.map((l) => (
              <button key={l.id} type="button" onClick={() => chooseLevel(l.id)} className={choice} data-testid={`level-${l.id}`}>{tr(l.label)}</button>
            ))}
          </div>
          {backBtn('feel')}
        </div>
      )}

      {step === 'safety' && (
        <div className="space-y-5">
          <p className="eyebrow">{tr({ ps: 'یوه بله پوښتنه، له هر چا', ur: 'ایک اور سوال، جو ہر ایک سے پوچھا جاتا ہے', en: 'One more question, asked of everyone' })}</p>
          <Heading hRef={headingRef}>{tr(SAFETY_Q)}</Heading>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            <button type="button" onClick={() => setStep('crisis')} className="min-h-[3.25rem] rounded-2xl border border-red-200 bg-red-50 hover:bg-red-100 font-bold text-red-800" data-testid="helper-safety-yes">{t('yes')}</button>
            <button type="button" onClick={() => setStep('result')} className={`${choice} text-center`} data-testid="helper-safety-no">{t('no')}</button>
          </div>
          {backBtn('level')}
        </div>
      )}

      {step === 'result' && feeling && level && (
        <Result feeling={feeling} level={level} onRestart={restart} hRef={headingRef} />
      )}

      {step === 'crisis' && <Crisis onRestart={restart} hRef={headingRef} />}
    </div>
  );
}

function Result({ feeling, level, onRestart, hRef }: { feeling: Feeling; level: Level; onRestart: () => void; hRef: HRef }) {
  const { tr } = useLanguage();
  const main = remedyFor(feeling, level);
  const others = feeling.alts.filter((a) => a.href !== main.href);
  const levelLabel = LEVELS.find((l) => l.id === level)!.label;
  return (
    <div className="space-y-5" data-testid="helper-result">
      <p className="eyebrow">{tr(feeling.label)} · {tr(levelLabel)}</p>
      <Heading hRef={hRef}>{tr({ ps: 'همدا اوس دا وازمویئ', ur: 'ابھی یہ آزمائیں', en: 'Try this now' })}</Heading>
      <div className="rounded-[1.5rem] bg-[#245C48] text-white p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5">
        <span className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0"><Icon name={main.icon} className="w-7 h-7" /></span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#d6e8dd]">{tr(main.kind)}{main.time ? <> · {tr(main.time)}</> : null}</p>
          <p className="mt-1 text-2xl font-bold" data-testid="helper-remedy-title">{tr(main.title)}</p>
          <p className="mt-2 text-[#e6f1ea] leading-relaxed">{tr(main.why)}</p>
        </div>
        <Link href={main.href} className="btn btn-light btn-lg self-start sm:self-center shrink-0" data-testid="helper-start">
          {tr({ ps: 'اوس پیل کړئ', ur: 'ابھی شروع کریں', en: 'Start now' })}<Icon name="arrow" className="w-5 h-5 rtl:rotate-180" />
        </Link>
      </div>

      {level === 'very' && main.href !== '/talk' && (
        <div className="rounded-2xl border border-[#ecd9a8] bg-[#fff8ea] p-4 leading-relaxed" data-testid="helper-talk-note">
          {tr({ ps: 'ځکه چې ډېر زیات دی، له یو چا سره خبرې ښايي له تمرین څخه زیاته مرسته وکړي.', ur: 'چونکہ یہ بہت شدید ہے، کسی سے بات کرنا مشق سے زیادہ مدد دے سکتا ہے۔', en: 'Because it feels very strong, talking to someone may help more than an exercise.' })}{' '}
          <Link href="/talk" className="font-bold text-ocean-700 underline">{tr({ ps: 'وګورئ له چا سره خبرې کولی شئ', ur: 'دیکھیں کس سے بات کر سکتے ہیں', en: 'See who you can talk to' })}</Link>
        </div>
      )}

      <div>
        <p className="font-bold text-gray-700">{tr({ ps: 'یا، که دا ستاسو لپاره نه وي', ur: 'یا، اگر یہ آپ کے لیے نہیں', en: 'Or, if that’s not for you' })}</p>
        <ul className="mt-3 grid sm:grid-cols-2 gap-3">
          {others.map((r: Remedy) => (
            <li key={r.href}>
              <Link href={r.href} className="group flex items-center gap-3 rounded-2xl border border-[#e4e6dd] bg-white hover:bg-[#f6f9f5] p-4 h-full" data-testid="helper-alt">
                <span className="w-10 h-10 rounded-xl bg-[#EDF3EB] text-ocean-700 flex items-center justify-center shrink-0"><Icon name={r.icon} className="w-5 h-5" /></span>
                <span className="flex-1 min-w-0">
                  <span className="block font-semibold text-gray-800">{tr(r.title)}</span>
                  <span className="block text-sm text-gray-600">{tr(r.kind)}</span>
                </span>
                <Icon name="arrow" className="w-4 h-4 text-calm-600 rtl:rotate-180" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <button type="button" onClick={onRestart} className="btn btn-ghost !px-2 text-sm" data-testid="helper-restart">
        <Icon name="arrow" className="w-4 h-4 rotate-180 rtl:rotate-0" />{tr({ ps: 'بیا پیل کړئ', ur: 'دوبارہ شروع کریں', en: 'Start again' })}
      </button>
    </div>
  );
}

function Crisis({ onRestart, hRef }: { onRestart: () => void; hRef: HRef }) {
  const { tr } = useLanguage();
  const rescue = helpline('rescue');
  const rozan = helpline('rozan');
  return (
    <div className="space-y-4" data-testid="helper-crisis" role="alert">
      <Heading hRef={hRef} tone="text-red-800">{tr({ ps: 'تاسو له دې سره یوازې نه یاست', ur: 'آپ اس کا سامنا اکیلے نہیں کر رہے', en: 'You don’t have to face this alone' })}</Heading>
      <p className="text-gray-700 leading-relaxed max-w-2xl">{tr({
        ps: 'مننه چې مو ووېل. لطفاً همدا اوس له یو ریښتیني انسان سره اړیکه ونیسئ. که په خطر کې یاست، ۱۱۲۲ ته زنګ ووهئ. که کولی شئ، یو باوري کس ته ووایاست چې درسره پاتې شي.',
        ur: 'بتانے کا شکریہ۔ براہِ کرم ابھی کسی حقیقی انسان سے رابطہ کریں۔ اگر آپ خطرے میں ہیں تو ۱۱۲۲ پر کال کریں۔ ہو سکے تو کسی قابلِ اعتماد شخص کو بتائیں اور ساتھ رہنے کو کہیں۔',
        en: 'Thank you for telling us. Please reach a real person now. If you are in danger, call 1122. If you can, tell someone you trust and ask them to stay with you.',
      })}</p>
      <div className="flex flex-wrap gap-3">
        <a href={`tel:${rescue.dial}`} className="btn btn-danger btn-lg" data-testid="helper-call-1122"><Icon name="phone" className="w-5 h-5" />{tr(rescue.name)}</a>
        <a href={`tel:${rozan.dial}`} className="btn btn-soft btn-lg"><Icon name="phone" className="w-5 h-5" /><span>{tr(rozan.name)} <span dir="ltr">{rozan.number}</span></span></a>
      </div>
      <p className="text-sm text-gray-600">{tr(rozan.hours)}</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/crisis" className="btn btn-soft" data-testid="helper-crisis-link"><Icon name="alert" className="w-5 h-5" />{tr({ ps: 'ټولې تصدیق شوې شمېرې', ur: 'تمام تصدیق شدہ نمبر', en: 'All checked helpline numbers' })}</Link>
        <Link href="/exercises#breathing" className="btn btn-ghost"><Icon name="wind" className="w-5 h-5" />{tr({ ps: 'تر هغه وخته ورو ساه واخلئ', ur: 'اس دوران آہستہ سانس لیں', en: 'Meanwhile, slow breathing' })}</Link>
      </div>
      <button type="button" onClick={onRestart} className="btn btn-ghost !px-2 text-sm" data-testid="helper-restart">
        <Icon name="arrow" className="w-4 h-4 rotate-180 rtl:rotate-0" />{tr({ ps: 'بېرته پیل ته', ur: 'شروع پر واپس', en: 'Back to start' })}
      </button>
    </div>
  );
}
