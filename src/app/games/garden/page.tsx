'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import GameNote from '@/components/games/GameNote';
import { loadGarden, resetGarden, waterGarden, GardenState, DROPS_PER_DAY } from '@/lib/activity';

// Grow Your Garden: every helpful activity earns a water drop. Watering grows
// the garden and unlocks new plants. Nothing is ever lost, there are no streaks,
// and missing days is completely fine.

const UNLOCKS: { at: number; name: L }[] = [
  { at: 1, name: { ps: 'وړه ټوکه', ur: 'ننھی کونپل', en: 'A tiny sprout' } },
  { at: 3, name: { ps: 'ځوان بوټی', ur: 'ننھا پودا', en: 'A young plant' } },
  { at: 6, name: { ps: 'لومړی ګل', ur: 'پہلا پھول', en: 'Your first flower' } },
  { at: 10, name: { ps: 'د ګلونو کتار', ur: 'پھولوں کی قطار', en: 'A row of tulips' } },
  { at: 15, name: { ps: 'کوچنۍ ونه', ur: 'چھوٹا درخت', en: 'A little tree' } },
  { at: 21, name: { ps: 'پتنګ', ur: 'تتلی', en: 'A butterfly' } },
  { at: 28, name: { ps: 'د ناستې ځای', ur: 'بیٹھنے کا بینچ', en: 'A garden bench' } },
  { at: 36, name: { ps: 'د مڼو ونه', ur: 'سیب کا درخت', en: 'An apple tree' } },
  { at: 45, name: { ps: 'کوچنی حوض', ur: 'چھوٹا تالاب', en: 'A small pond' } },
  { at: 55, name: { ps: 'لمر ګلونه', ur: 'سورج مکھی', en: 'Sunflowers' } },
  { at: 66, name: { ps: 'څراغ', ur: 'لالٹین', en: 'A garden lantern' } },
  { at: 80, name: { ps: 'مرغان', ur: 'پرندے', en: 'Visiting birds' } },
];

function Tulip({ x, c }: { x: number; c: string }) {
  return <g transform={`translate(${x} 250)`}><path d="M0 0 L0 22" stroke="#3d8c4f" strokeWidth={3} /><path d="M-7 -12 L-7 0 Q0 6 7 0 L7 -12 L3.5 -6 L0 -13 L-3.5 -6Z" fill={c} /></g>;
}

function GardenScene({ w }: { w: number }) {
  const { tr } = useLanguage();
  const stage = w >= 6 ? 4 : w >= 3 ? 3 : w >= 1 ? 2 : 1;
  return (
    <svg viewBox="0 0 400 320" className="w-full rounded-3xl border border-[#e4e6dd]" role="img" aria-label={tr({ ps: 'ستاسو باغ', ur: 'آپ کا باغ', en: 'Your garden' })}>
      <rect width="400" height="320" fill="#e3f3f8" />
      <circle cx="340" cy="56" r="26" fill="#fff1b8" />
      {w >= 80 && <><path d="M90 60 q5 -6 10 0 q5 -6 10 0" stroke="#33524c" strokeWidth="2.5" fill="none" /><path d="M120 44 q5 -6 10 0 q5 -6 10 0" stroke="#33524c" strokeWidth="2.5" fill="none" /></>}
      <path d="M0 200 Q200 170 400 200 L400 320 L0 320Z" fill="#a8d8a0" />
      <path d="M0 250 Q200 230 400 250 L400 320 L0 320Z" fill="#8ccb85" />
      {w >= 45 && <ellipse cx="300" cy="275" rx="52" ry="16" fill="#8fd0e3" stroke="#6bb8cf" strokeWidth="2" />}
      {w >= 15 && <g transform="translate(70 215)"><rect x="-4" y="0" width="8" height="34" fill="#6b5035" /><circle cy="-14" r="26" fill="#4f9a5d" /><circle cx="-16" cy="-2" r="16" fill="#4f9a5d" /><circle cx="16" cy="-2" r="16" fill="#4f9a5d" /></g>}
      {w >= 36 && <g transform="translate(335 200)"><rect x="-4" y="0" width="8" height="38" fill="#6b5035" /><circle cy="-16" r="28" fill="#3f8c50" /><circle cx="-18" cy="-2" r="17" fill="#3f8c50" /><circle cx="18" cy="-2" r="17" fill="#3f8c50" />{[[-10, -20], [8, -26], [14, -6], [-16, -4], [0, -8]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill="#e85d5d" />)}</g>}
      {w >= 28 && <g transform="translate(130 238)"><rect x="0" y="0" width="56" height="6" rx="2" fill="#a0714a" /><rect x="0" y="-12" width="56" height="5" rx="2" fill="#a0714a" /><rect x="4" y="6" width="4" height="12" fill="#7a5233" /><rect x="48" y="6" width="4" height="12" fill="#7a5233" /></g>}
      {w >= 66 && <g transform="translate(240 200)"><rect x="-1.5" y="0" width="3" height="48" fill="#4a5a56" /><rect x="-7" y="-14" width="14" height="16" rx="3" fill="#fff4c7" stroke="#4a5a56" strokeWidth="2" /></g>}
      {w >= 10 && <>{[30, 50, 360, 380].map((x, i) => <Tulip key={x} x={x} c={['#f28b82', '#f2a7c3', '#c7a7f2', '#f7c948'][i]} />)}</>}
      {w >= 55 && <>{[150, 180].map((x) => <g key={x} transform={`translate(${x} 280)`}><path d="M0 0 L0 30" stroke="#3d8c4f" strokeWidth="3" /><circle r="9" fill="#f7c948" /><circle r="4" fill="#7a5233" /></g>)}</>}
      {w >= 21 && <g transform="translate(260 150)"><ellipse cx="-6" cy="0" rx="7" ry="10" fill="#f29e4c" /><ellipse cx="6" cy="0" rx="7" ry="10" fill="#f29e4c" /><rect x="-1" y="-8" width="2" height="16" fill="#33524c" /></g>}
      {/* The main plant in the middle */}
      <g transform="translate(200 262)">
        <ellipse cx="0" cy="8" rx="30" ry="7" fill="#7b5a3c" />
        {stage === 1 && <ellipse cx="0" cy="2" rx="6" ry="4" fill="#a0714a" />}
        {stage >= 2 && <path d={`M0 6 L0 ${stage === 2 ? -14 : -44}`} stroke="#3d8c4f" strokeWidth="4" />}
        {stage >= 2 && <path d="M0 -6 Q-14 -16 -18 -4 Q-8 -2 0 -6Z" fill="#5fae5f" />}
        {stage >= 3 && <path d="M0 -24 Q14 -34 18 -22 Q8 -20 0 -24Z" fill="#5fae5f" />}
        {stage === 4 && <g transform="translate(0 -50)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-9" rx="6" ry="10" fill="#f2a7c3" transform={`rotate(${a})`} />)}<circle r="6" fill="#f7c948" /></g>}
      </g>
    </svg>
  );
}

export default function GardenPage() {
  const { tr, dir } = useLanguage();
  const [g, setG] = useState<GardenState>({ drops: 0, watered: 0, earned: {} });
  const [splash, setSplash] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => setG(loadGarden()), []);

  function water() {
    const before = g.watered;
    const next = waterGarden();
    setG({ ...next });
    const unlocked = UNLOCKS.find((u) => u.at > before && u.at <= next.watered);
    setSplash(unlocked ? tr({ ps: `نوی: ${tr(unlocked.name)}!`, ur: `نیا: ${tr(unlocked.name)}!`, en: `New: ${tr(unlocked.name)}!` }) : tr({ ps: 'مننه، بوټي اوبه وڅښلې', ur: 'شکریہ، پودوں نے پانی پی لیا', en: 'Thank you, the plants drank the water' }));
    setTimeout(() => setSplash(''), 2500);
  }

  const next = UNLOCKS.find((u) => u.at > g.watered);

  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'خپل باغ وروزئ', ur: 'اپنا باغ اگائیں', en: 'Grow Your Garden' }} backHref="/games" />

      <GardenScene w={g.watered} />

      <div className="flex items-center gap-3 mt-4">
        <button data-testid="garden-water" onClick={water} disabled={g.drops < 1} className={`rounded-full px-6 py-3 font-bold text-white ${g.drops < 1 ? 'bg-gray-300' : 'bg-ocean-600 hover:bg-ocean-700'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}>
          💧 {tr({ ps: 'اوبه ورکړئ', ur: 'پانی دیں', en: 'Water' })}
        </button>
        <p className="text-gray-700" data-testid="garden-drops" data-drops={g.drops} data-watered={g.watered}>{tr({ ps: `${g.drops} څاڅکي لرئ`, ur: `آپ کے پاس ${g.drops} قطرے ہیں`, en: `You have ${g.drops} drops` })}</p>
      </div>
      <p className="h-6 mt-2 text-calm-700 font-semibold" aria-live="polite">{splash}</p>

      {next && (
        <p className="text-sm text-gray-600">
          {tr({ ps: `بل: ${tr(next.name)}، ${next.at - g.watered} نور ځله اوبه`, ur: `اگلا: ${tr(next.name)}، مزید ${next.at - g.watered} بار پانی`, en: `Next: ${tr(next.name)}, after ${next.at - g.watered} more waterings` })}
        </p>
      )}

      <section className="glass-card rounded-3xl p-5 mt-5">
        <h2 className="font-bold text-ocean-700 mb-2">{tr({ ps: 'څاڅکي څنګه ترلاسه کړو', ur: 'قطرے کیسے ملتے ہیں', en: 'How to earn drops' })}</h2>
        <ul className="text-gray-700 space-y-1 list-disc ps-5">
          <li><Link className="underline" href="/daily">{tr({ ps: 'د نن پنځه دقیقې', ur: 'آج کے پانچ منٹ', en: 'Today’s five minutes' })}</Link></li>
          <li><Link className="underline" href="/mood">{tr({ ps: 'د مزاج ثبت', ur: 'موڈ کا اندراج', en: 'A mood check-in' })}</Link></li>
          <li><Link className="underline" href="/games">{tr({ ps: 'یوه لوبه بشپړول', ur: 'کوئی گیم مکمل کرنا', en: 'Finishing a game' })}</Link></li>
          <li><Link className="underline" href="/journal">{tr({ ps: 'په ډایري کې لیکل', ur: 'جرنل میں لکھنا', en: 'Writing in your journal' })}</Link></li>
          <li><Link className="underline" href="/peaceful">{tr({ ps: 'آرامه شېبه', ur: 'پرسکون لمحہ', en: 'A peaceful moment' })}</Link></li>
        </ul>
        <p className="text-sm text-gray-500 mt-3 leading-relaxed">
          {tr({
            ps: `هر ډول فعالیت په ورځ کې یو څاڅکی ورکوي، تر ${DROPS_PER_DAY} څاڅکو پورې. ستاسو باغ هېڅکله نه وچېږي. که څو ورځې رانه شئ، هېڅ خبره نه ده: باغ به ستاسو انتظار کوي.`,
            ur: `ہر قسم کی سرگرمی روزانہ ایک قطرہ دیتی ہے، زیادہ سے زیادہ ${DROPS_PER_DAY} قطرے۔ آپ کا باغ کبھی نہیں مرجھاتا۔ اگر کچھ دن نہ آ سکیں تو کوئی بات نہیں: باغ آپ کا انتظار کرے گا۔`,
            en: `Each kind of activity gives one drop a day, up to ${DROPS_PER_DAY} drops a day. Your garden never wilts. If you miss some days, that is completely fine: it will be waiting for you.`,
          })}
        </p>
      </section>

      <section className="mt-5">
        <h2 className="font-bold text-ocean-700 mb-2">{tr({ ps: 'ستاسو باغ', ur: 'آپ کا باغ', en: 'Your garden so far' })}</h2>
        <ul className="grid grid-cols-2 gap-2">
          {UNLOCKS.map((u) => (
            <li key={u.at} className={`rounded-2xl px-3 py-2 text-sm border ${g.watered >= u.at ? 'bg-calm-50 border-calm-200 text-calm-800' : 'bg-white border-[#e4e6dd] text-gray-400'}`}>
              {g.watered >= u.at ? '✓ ' : '○ '}{tr(u.name)}
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-6">
        {!confirmReset ? (
          <button type="button" data-testid="garden-reset" onClick={() => setConfirmReset(true)} className="text-sm text-gray-500 underline underline-offset-4">
            {tr({ ps: 'باغ له سره پیل کړئ', ur: 'باغ دوبارہ شروع کریں', en: 'Start the garden again' })}
          </button>
        ) : (
          <div role="alertdialog" aria-labelledby="garden-reset-q" className="dialog-in rounded-2xl bg-red-50 border border-red-100 p-4">
            <p id="garden-reset-q" className="text-red-700 text-sm mb-3">
              {tr({ ps: 'ستاسو ټول بوټي او څاڅکي به پاک شي. دا بېرته نه راګرځي. ډاډه یاست؟', ur: 'آپ کے تمام پودے اور قطرے مٹ جائیں گے۔ یہ واپس نہیں ہو سکتا۔ کیا آپ کو یقین ہے؟', en: 'All your plants and drops will be cleared. This cannot be undone. Are you sure?' })}
            </p>
            <div className="flex gap-2">
              <button type="button" data-testid="garden-reset-yes" onClick={() => { setG(resetGarden()); setConfirmReset(false); }} className="btn bg-red-500 text-white">{tr({ ps: 'هو، له سره', ur: 'ہاں، دوبارہ شروع کریں', en: 'Yes, start again' })}</button>
              <button type="button" onClick={() => setConfirmReset(false)} className="btn btn-soft">{tr({ ps: 'نه', ur: 'نہیں', en: 'No' })}</button>
            </div>
          </div>
        )}
      </div>
      <GameNote />
    </div>
  );
}
