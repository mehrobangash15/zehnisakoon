'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icon';
import { REVIEW, REVIEW_LABEL } from '@/data/review-status';
import { helpline } from '@/data/helplines';

const rozan = helpline('rozan');

// An INFORMAL wellbeing reflection written in plain language. It is NOT a
// validated clinical screening tool (it is not the PHQ-9 or GAD-7), it does
// not diagnose, and it has NO scoring cut-offs: the result only lists the
// areas the person said trouble them often, with referral guidance.
// Nothing is saved. Review status lives in src/data/review-status.ts.

const questionKeys = [
  'screeningQ1', 'screeningQ2', 'screeningQ3', 'screeningQ4', 'screeningQ5',
  'screeningQ6', 'screeningQ7', 'screeningQ8', 'screeningQ9',
] as const;
const answerKeys = ['answerNever', 'answerSometimes', 'answerOften', 'answerAlways'] as const;

// Question 2 asks if things STILL make you happy, so "every day" is the good answer.
const REVERSED = new Set([1]);

const SAFETY_Q: L = {
  ps: 'په تېرو دوو اونیو کې، ایا داسې فکرونه درته راغلي چې مړ شئ نو ښه به وي، یا ځان ته زیان ورسوئ؟',
  ur: 'پچھلے دو ہفتوں میں، کیا آپ کو ایسے خیالات آئے کہ مر جانا بہتر ہے، یا خود کو نقصان پہنچائیں؟',
  en: 'In the last two weeks, have you had thoughts that you would be better off dead, or of hurting yourself?',
};

type Stage = 'intro' | 'questions' | 'safety' | 'result';

/** Plain names for what each question is about (same order as questionKeys). */
const AREAS: L[] = [
  { ps: 'خپګان یا ډېر خفه کېدل', ur: 'اداسی یا بہت دکھی محسوس کرنا', en: 'Feeling sad or down' },
  { ps: 'له هغو شیانو خوند نه اخیستل چې پخوا مو خوښېدل', ur: 'پسندیدہ چیزوں میں مزہ نہ آنا', en: 'Less enjoyment in things you used to like' },
  { ps: 'د خوب ستونزې', ur: 'نیند کے مسائل', en: 'Sleep problems' },
  { ps: 'ستړیا', ur: 'تھکن', en: 'Tiredness' },
  { ps: 'له ځانه ناخوښي', ur: 'اپنے آپ سے ناخوشی', en: 'Feeling bad about yourself' },
  { ps: 'تمرکز', ur: 'توجہ میں مشکل', en: 'Trouble focusing' },
  { ps: 'ډېره وېره یا اندېښنه', ur: 'بہت زیادہ ڈر یا فکر', en: 'A lot of fear or worry' },
  { ps: 'د بدن نښې (زړه درزېدل، ساه تنګي، رېږدېدل)', ur: 'جسمانی علامات (دل کی تیز دھڑکن، سانس کی تنگی، کپکپی)', en: 'Body signs (racing heart, short of breath, shaking)' },
  { ps: 'د یوې بدې پېښې یادونه چې بېرته راځي', ur: 'کسی برے واقعے کی بار بار یاد', en: 'Memories of a bad event that keep coming back' },
];

function ExperimentalNote() {
  const { tr } = useLanguage();
  return (
    <div className="rounded-2xl bg-sunset-50 border border-sunset-200 px-4 py-3 mb-4 flex gap-2 text-sm text-gray-700" data-testid="experimental-note">
      <Icon name="alert" className="w-5 h-5 flex-shrink-0 text-[#7a5a1e]" />
      <p>
        <strong>{tr({ ps: 'غیر رسمي د ښه والي فکر کول، نه کلینیکي ازموینه.', ur: 'غیر رسمی فلاحی جائزہ، کلینیکل اسکریننگ ٹول نہیں۔', en: 'An informal wellbeing reflection, not a clinical screening tool.' })}</strong>{' '}
        {tr({
          ps: 'دا تشخیص نه کوي، نمرې یا کلینیکي حدونه نه لري، او لا تر اوسه د کلینیکي ماهر له خوا نه دی کتل شوی.',
          ur: 'یہ تشخیص نہیں کرتا، اس میں کوئی اسکور یا کلینیکل حد نہیں، اور ابھی کسی کلینیکل ماہر نے اس کا جائزہ نہیں لیا۔',
          en: 'It does not diagnose, has no scores or clinical cut-offs, and has not yet been reviewed by a clinician.',
        })}{' '}
        <span className="font-semibold" data-testid="review-status" data-status={REVIEW.screening.status}>{tr(REVIEW_LABEL[REVIEW.screening.status])}.</span>
      </p>
    </div>
  );
}

export default function ScreeningPage() {
  const { t, tr, dir } = useLanguage();
  const [stage, setStage] = useState<Stage>('intro');
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [safetyFlag, setSafetyFlag] = useState(false);
  const total = questionKeys.length;

  function selectAnswer(i: number) {
    const score = REVERSED.has(current) ? 3 - i : i;
    const next = [...answers.slice(0, current), score];
    setAnswers(next);
    if (current + 1 < total) setCurrent(current + 1);
    else setStage('safety');
  }

  function goBack() {
    if (current > 0) setCurrent(current - 1);
    else setStage('intro');
  }

  function restart() {
    setCurrent(0);
    setAnswers([]);
    setSafetyFlag(false);
    setStage('intro');
  }

  if (stage === 'intro') {
    return (
      <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
        <PageHeader titleKey="menuCheckYourself" backHref="/support" />
        <ExperimentalNote />
        <div className="glass-card rounded-3xl p-6">
          <p className="text-gray-700 leading-relaxed mb-4">{t('screeningIntro')}</p>
          <ul className="space-y-2 text-sm text-gray-600 mb-5">
            <li className="flex gap-2"><Icon name="clipboard" className="w-5 h-5 text-calm-600 flex-shrink-0" />{tr({ ps: '۱۰ لنډې پوښتنې، شاوخوا دوه دقیقې. د تېرو دوو اونیو په اړه فکر وکړئ.', ur: '۱۰ مختصر سوالات، تقریباً دو منٹ۔ پچھلے دو ہفتوں کے بارے میں سوچیں۔', en: '10 short questions, about two minutes. Think about the last two weeks.' })}</li>
            <li className="flex gap-2"><Icon name="lock" className="w-5 h-5 text-calm-600 flex-shrink-0" />{tr({ ps: 'ستاسو ځوابونه چېرته نه خوندي کیږي او نه لېږل کیږي', ur: 'آپ کے جوابات کہیں محفوظ یا بھیجے نہیں جاتے', en: 'Your answers are not saved or sent anywhere' })}</li>
            <li className="flex gap-2"><Icon name="alert" className="w-5 h-5 text-calm-600 flex-shrink-0" />{tr({ ps: 'دا تشخیص نه دی. یوازې ډاکټر یا رواني ماهر تشخیص کولی شي.', ur: 'یہ تشخیص نہیں ہے۔ تشخیص صرف ڈاکٹر یا ماہرِ نفسیات کر سکتا ہے۔', en: 'This is not a diagnosis. Only a doctor or psychologist can diagnose.' })}</li>
          </ul>
          <button data-testid="screening-start" onClick={() => setStage('questions')} className="w-full bg-ocean-700 hover:bg-ocean-800 text-white py-4 rounded-full text-lg font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">
            {t('start')}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-4 leading-relaxed">
          {tr({
            ps: 'دا پوښتنې په ساده ژبه لیکل شوې او لا تر اوسه د کلینیکي ماهر له خوا نه دي کتل شوې. ځان ارزونه یوازې یو پیل دی: دا ډېر څه نه شي لیدلی چې یو ډاکټر یې په خبرو کې لیدلی شي.',
            ur: 'یہ سوالات آسان زبان میں لکھے گئے ہیں اور ابھی تک کسی کلینیکل ماہر نے ان کا جائزہ نہیں لیا۔ خود جائزہ صرف ایک آغاز ہے: یہ بہت سی وہ باتیں نہیں دیکھ سکتا جو ڈاکٹر بات چیت میں دیکھ سکتا ہے۔',
            en: 'These questions are written in plain language and have not yet been reviewed by a clinician. A self-check is only a starting point: it cannot see much of what a doctor can notice in a conversation.',
          })}
        </p>
      </div>
    );
  }

  if (stage === 'safety') {
    return (
      <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
        <PageHeader titleKey="menuCheckYourself" backHref="/support" />
        <div className="glass-card rounded-3xl p-6 mb-4">
          <p className="text-sm text-gray-500 mb-2">{total + 1} / {total + 1}</p>
          <p className="text-xl leading-relaxed text-gray-800 font-medium">{tr(SAFETY_Q)}</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button data-testid="safety-yes" onClick={() => { setSafetyFlag(true); setStage('result'); }} className="glass-card rounded-2xl py-4 text-lg font-semibold text-gray-700">{t('yes')}</button>
          <button data-testid="safety-no" onClick={() => { setSafetyFlag(false); setStage('result'); }} className="glass-card rounded-2xl py-4 text-lg font-semibold text-gray-700">{t('no')}</button>
        </div>
        <button onClick={() => { setCurrent(total - 1); setStage('questions'); }} className="mt-4 text-calm-600 font-medium">{t('back')}</button>
      </div>
    );
  }

  if (stage === 'result') {
    // No score and no levels: list the areas answered "often" or "every day"
    const frequent = answers.map((a, i) => (a >= 2 ? i : -1)).filter((i) => i >= 0);

    return (
      <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
        <PageHeader titleKey="menuCheckYourself" backHref="/support" />
        {safetyFlag && (
          <div className="rounded-3xl bg-red-50 border border-red-100 p-5 mb-4" role="alert">
            <h2 className="text-lg font-bold text-red-600 mb-1">
              {tr({ ps: 'مننه چې مو ووېل. ستاسو خوندیتوب مهم دی.', ur: 'بتانے کا شکریہ۔ آپ کی حفاظت سب سے اہم ہے۔', en: 'Thank you for telling us. Your safety matters most.' })}
            </h2>
            <p className="text-red-700 leading-relaxed mb-3">
              {tr({
                ps: 'لطفاً نن له یو چا سره خبرې وکړئ: کورنۍ، ملګری، ډاکټر یا مرستې لاین. که اوس په خطر کې یاست، ۱۱۲۲ ته زنګ ووهئ.',
                ur: 'براہِ کرم آج ہی کسی سے بات کریں: گھر والے، دوست، ڈاکٹر یا ہیلپ لائن۔ اگر آپ ابھی خطرے میں ہیں تو ۱۱۲۲ پر کال کریں۔',
                en: 'Please talk to someone today: family, a friend, a doctor or a helpline. If you are in danger now, call 1122.',
              })}
            </p>
            <ul className="list-disc ps-6 text-red-700 text-sm space-y-1 mb-3">
              <li>{tr({ ps: 'که کولی شئ، همدا اوس یو باوري کس ته ووایاست او ترې وغواړئ چې درسره پاتې شي.', ur: 'ہو سکے تو ابھی کسی قابلِ اعتماد شخص کو بتائیں اور ان سے ساتھ رہنے کو کہیں۔', en: 'If you can, tell someone you trust right now and ask them to stay with you.' })}</li>
              <li>{tr({ ps: 'له هغو شیانو لرې شئ چې ځان ته پرې زیان رسولی شئ.', ur: 'ان چیزوں سے دور ہو جائیں جن سے آپ خود کو نقصان پہنچا سکتے ہیں۔', en: 'Move away from anything you could use to hurt yourself.' })}</li>
              <li>{tr({ ps: `د خبرو لپاره: ${tr(rozan.name)} (${tr(rozan.hours)})`, ur: `بات کرنے کے لیے: ${tr(rozan.name)} (${tr(rozan.hours)})`, en: `To talk: ${tr(rozan.name)} (${tr(rozan.hours)})` })}</li>
            </ul>
            <div className="flex flex-wrap gap-2">
              <a href="tel:1122" className="inline-flex items-center gap-2 bg-red-600 text-white rounded-2xl px-5 py-2.5 font-bold"><Icon name="phone" className="w-5 h-5" /><span dir="ltr">1122</span></a>
              <a href={`tel:${rozan.dial}`} className="inline-flex items-center gap-2 bg-white border border-red-200 text-red-700 rounded-2xl px-5 py-2.5 font-bold"><Icon name="phone" className="w-5 h-5" /><span dir="ltr">{rozan.number}</span></a>
              <Link href="/crisis" className="inline-flex items-center bg-white border border-red-200 text-red-600 rounded-full px-5 py-2.5 font-bold">{tr({ ps: 'مرسته او شمېرې', ur: 'مدد اور نمبر', en: 'Help and numbers' })}</Link>
            </div>
          </div>
        )}

        <ExperimentalNote />
        <div className="glass-card rounded-3xl p-6" data-testid="screening-result" data-count={frequent.length}>
          <h2 className="text-2xl font-bold mb-3 text-ocean-700">{tr({ ps: 'ستاسو ځوابونه', ur: 'آپ کے جوابات', en: 'Your answers' })}</h2>
          {frequent.length === 0 ? (
            <p className="text-gray-700 leading-relaxed">{tr({
              ps: 'تاسو د یوې پوښتنې لپاره هم «ډېر ځله» یا «هره ورځ» نه دی ټاکلی. که حال مو بدل شو، بیا راشئ.',
              ur: 'آپ نے کسی سوال کے لیے «اکثر» یا «ہر روز» نہیں چنا۔ اگر حالات بدلیں تو دوبارہ آئیں۔',
              en: 'You did not choose “often” or “every day” for any question. If things change, you are welcome to come back.',
            })}</p>
          ) : (
            <>
              <p className="text-gray-700 leading-relaxed mb-2">{tr({
                ps: 'تاسو وویل چې دا شیان ډېر ځله یا هره ورځ تاسو ځوروي:',
                ur: 'آپ نے بتایا کہ یہ چیزیں اکثر یا روزانہ آپ کو تنگ کرتی ہیں:',
                en: 'You said these trouble you often or every day:',
              })}</p>
              <ul className="list-disc ps-6 text-gray-700 space-y-1 mb-3">
                {frequent.map((i) => <li key={i}>{tr(AREAS[i])}</li>)}
              </ul>
            </>
          )}
          <p className="text-gray-700 leading-relaxed">{tr({
            ps: 'که دا احساسات له دوو اونیو زیات دوام وکړي، یا ستاسو کور، کار، زده کړې یا اړیکې خرابې کړي، له ډاکټر، سایکالوجسټ یا Lady Health Worker سره خبرې کول ښه ګام دی. دا د کمزورۍ نښه نه ده.',
            ur: 'اگر یہ احساسات دو ہفتوں سے زیادہ رہیں، یا آپ کے گھر، کام، پڑھائی یا رشتوں کو متاثر کریں، تو ڈاکٹر، سائیکالوجسٹ یا لیڈی ہیلتھ ورکر سے بات کرنا اچھا قدم ہے۔ یہ کمزوری کی نشانی نہیں۔',
            en: 'If these feelings last more than two weeks, or get in the way of home, work, studies or relationships, talking to a doctor, psychologist or Lady Health Worker is a good step. It is not a sign of weakness.',
          })}</p>
          <p className="text-xs text-gray-500 mt-4">
            {tr({ ps: 'دا پایله تشخیص نه دی او هېڅ نمره نه لري. دا یوازې ستاسو د خپلو ځوابونو لنډیز دی.', ur: 'یہ نتیجہ تشخیص نہیں اور اس کا کوئی اسکور نہیں۔ یہ صرف آپ کے اپنے جوابات کا خلاصہ ہے۔', en: 'This is not a diagnosis and has no score. It is only a summary of your own answers.' })}
          </p>
        </div>

        <h3 className="font-bold text-ocean-700 mt-6 mb-2">{tr({ ps: 'بل ګام', ur: 'اگلا قدم', en: 'Next steps' })}</h3>
        <div className="grid gap-2">
          {!safetyFlag && (
            <Link href="/crisis" className="rounded-2xl bg-red-50 border border-red-100 text-red-700 px-5 py-3 font-semibold">{tr({ ps: 'که هر وخت ځان په خطر کې احساس کړئ: بیړنۍ مرسته', ur: 'اگر کبھی خود کو خطرے میں محسوس کریں: فوری مدد', en: 'If you ever feel unsafe: urgent help' })}</Link>
          )}
          {frequent.length > 0 && (
            <Link href="/professional" className="glass-card rounded-2xl px-5 py-3 font-semibold text-ocean-700">{tr({ ps: 'له ماهر سره د خبرو لارې', ur: 'ماہر سے بات کرنے کے طریقے', en: 'Ways to talk to a professional' })}</Link>
          )}
          <Link href="/exercises" className="glass-card rounded-2xl px-5 py-3 font-semibold text-ocean-700">{tr({ ps: 'د آرامۍ تمرین', ur: 'سکون کی مشق', en: 'Try a calming exercise' })}</Link>
          <Link href="/directory" className="glass-card rounded-2xl px-5 py-3 font-semibold text-ocean-700">{tr({ ps: 'ستاسو په ولسوالۍ کې خدمتونه', ur: 'آپ کے ضلع میں سروسز', en: 'Services in your district' })}</Link>
          <Link href="/library" className="glass-card rounded-2xl px-5 py-3 font-semibold text-ocean-700">{tr({ ps: 'نور زده کړئ', ur: 'مزید جانیں', en: 'Learn more' })}</Link>
        </div>

        <button data-testid="screening-restart" onClick={restart} className="w-full mt-5 bg-ocean-700 hover:bg-ocean-800 text-white py-4 rounded-full text-lg font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{t('tryAgain')}</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader titleKey="menuCheckYourself" backHref="/support" />
      <div className="mb-5">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-bold text-ocean-700">{current + 1} / {total + 1}</span>
        </div>
        <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-[#e4e6dd]" role="progressbar" aria-valuemin={0} aria-valuemax={total + 1} aria-valuenow={current + 1}>
          <div className="h-full bg-calm-600 rounded-full transition-all duration-500" style={{ width: `${((current + 1) / (total + 1)) * 100}%` }} />
        </div>
      </div>

      <div className="glass-card rounded-3xl p-6 mb-5 dialog-in" key={current} data-testid="question">
        <p className="text-xl leading-relaxed text-gray-800 font-medium">{t(questionKeys[current])}</p>
      </div>

      <div className="space-y-3">
        {answerKeys.map((key, i) => {
          const prev = answers[current];
          const chosen = prev !== undefined && (REVERSED.has(current) ? 3 - prev : prev) === i;
          return (
          <button key={key} onClick={() => selectAnswer(i)} aria-pressed={chosen} data-testid={`answer-${i}`}
            className={`w-full text-start glass-card rounded-2xl px-5 py-4 text-lg hover:border-calm-300 ${chosen ? 'border-calm-500 ring-2 ring-calm-200' : ''}`}>
            <span className="text-gray-700 font-medium">{t(key)}</span>
          </button>
          );
        })}
      </div>
      <button data-testid="screening-back" onClick={goBack} className="mt-4 text-calm-600 font-medium">{t('back')}</button>
    </div>
  );
}
