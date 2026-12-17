'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Choice from '@/components/games/Choice';
import { NatureSound, SoundKind } from '@/lib/nature-sound';
import { GUIDED, Guided } from '@/data/guided';
import { logActivity } from '@/lib/activity';

const SOUNDS: { id: SoundKind; icon: string; name: L }[] = [
  { id: 'rain', icon: '🌧️', name: { ps: 'باران', ur: 'بارش', en: 'Rain' } },
  { id: 'river', icon: '🏞️', name: { ps: 'سیند', ur: 'دریا', en: 'River' } },
  { id: 'wind', icon: '🌬️', name: { ps: 'نرم باد', ur: 'ہلکی ہوا', en: 'Gentle wind' } },
  { id: 'birds', icon: '🐦', name: { ps: 'مرغان', ur: 'پرندے', en: 'Birds' } },
];

function GuidedPlayer({ g, onClose }: { g: Guided; onClose: () => void }) {
  const { tr } = useLanguage();
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(g.steps[0].secs);
  const [paused, setPaused] = useState(false);
  const done = i >= g.steps.length;

  useEffect(() => {
    if (done || paused) return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [done, paused, i]);

  useEffect(() => {
    if (!done && left <= 0) { const n = i + 1; setI(n); if (n < g.steps.length) setLeft(g.steps[n].secs); }
  }, [left, i, done, g.steps]);

  useEffect(() => { if (done) logActivity('relax'); }, [done]);

  return (
    <div className="glass-card rounded-3xl p-6">
      <h2 className="text-xl font-bold text-ocean-700 mb-1">{tr(g.title)}</h2>
      {!done ? (
        <>
          <p className="text-sm text-gray-500 mb-4">{i + 1} / {g.steps.length}</p>
          <p className="text-2xl leading-relaxed text-gray-800 min-h-[6rem]" aria-live="polite">{tr(g.steps[i].text)}</p>
          {g.note && <p data-testid="guided-note" className="text-sm text-calm-700 bg-[#edf3eb] rounded-xl px-3 py-2 mt-3">{tr(g.note)}</p>}
          <div className="w-full h-1.5 bg-gray-100 rounded-full mt-4 overflow-hidden"><div className="h-full bg-calm-400 transition-all duration-1000" style={{ width: `${100 - (left / g.steps[i].secs) * 100}%` }} /></div>
          <div className="flex gap-2 mt-5">
            <button onClick={() => setPaused(!paused)} className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-5 py-2.5 font-bold">{paused ? tr({ ps: 'دوام', ur: 'جاری', en: 'Resume' }) : tr({ ps: 'ودروئ', ur: 'وقفہ', en: 'Pause' })}</button>
            <button onClick={() => { const n = i + 1; setI(n); if (n < g.steps.length) setLeft(g.steps[n].secs); }} className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-5 py-2.5 font-bold">{tr({ ps: 'بل', ur: 'اگلا', en: 'Next' })}</button>
            <button onClick={onClose} className="text-gray-500 px-3">{tr({ ps: 'بس', ur: 'بند', en: 'Stop' })}</button>
          </div>
        </>
      ) : (
        <>
          <p className="text-lg text-gray-700 my-4">{tr({ ps: 'مننه چې د ځان لپاره مو وخت وایست.', ur: 'اپنے لیے وقت نکالنے کا شکریہ۔', en: 'Thank you for taking this time for yourself.' })}</p>
          <button onClick={onClose} className="bg-ocean-700 text-white rounded-full px-6 py-3 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'بېرته', ur: 'واپس', en: 'Back' })}</button>
        </>
      )}
    </div>
  );
}

export default function PeacefulPage() {
  const { tr, dir } = useLanguage();
  const engine = useRef<NatureSound | null>(null);
  const [playing, setPlaying] = useState<SoundKind | null>(null);
  const [volume, setVolume] = useState(0.6);
  const [timer, setTimer] = useState(10);
  const [guided, setGuided] = useState<Guided | null>(null);
  const [failed, setFailed] = useState(false);
  const stopAt = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { engine.current?.close(); if (stopAt.current) clearTimeout(stopAt.current); }, []);

  function play(k: SoundKind) {
    engine.current ||= new NatureSound();
    if (playing === k) { engine.current.stop(); setPlaying(null); return; }
    setPlaying(k);
    setFailed(false);
    engine.current.start(k, volume).then((ok) => { if (!ok) { setPlaying((cur) => (cur === k ? null : cur)); setFailed(true); } });
    logActivity('relax');
    if (stopAt.current) clearTimeout(stopAt.current);
    if (timer > 0) stopAt.current = setTimeout(() => { engine.current?.stop(); setPlaying(null); }, timer * 60000);
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'پرسکونه شېبې', ur: 'پرسکون لمحات', en: 'Peaceful Moments' }} backHref="/wellness" />

      {guided ? <GuidedPlayer g={guided} onClose={() => setGuided(null)} /> : (
        <>
          <section className="mb-6">
            <h2 className="text-lg font-bold text-ocean-700 mb-1">{tr({ ps: 'د طبیعت غږونه', ur: 'فطرت کی آوازیں', en: 'Nature sounds' })}</h2>
            <p className="text-sm text-gray-500 mb-3">{tr({ ps: 'د طبیعت رښتیني غږونه. یو ځل چې ایپ پرانیستل شي، بې انټرنېټه هم کار کوي.', ur: 'فطرت کی اصل ریکارڈنگز۔ ایپ ایک بار کھل جائے تو بغیر انٹرنیٹ بھی چلتی ہیں۔', en: 'Real nature recordings. Once the app has opened, they also work offline.' })}</p>
            {failed && <p role="status" data-testid="sound-failed" className="text-sm text-[#9a3b2a] mb-3">{tr({ ps: 'غږ پیل نه شو. د انټرنېټ سره یو ځل بیا هڅه وکړئ.', ur: 'آواز شروع نہیں ہو سکی۔ انٹرنیٹ کے ساتھ دوبارہ کوشش کریں۔', en: 'The sound could not start. Please try again with internet.' })}</p>}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {SOUNDS.map((s) => (
                <button key={s.id} data-testid={`sound-${s.id}`} onClick={() => play(s.id)} aria-pressed={playing === s.id}
                  className={`rounded-3xl p-4 border flex flex-col items-center gap-2 ${playing === s.id ? 'bg-ocean-600 border-ocean-700 text-white' : 'glass-card text-ocean-700'}`}>
                  <span className="text-4xl" aria-hidden="true">{s.icon}</span>
                  <span className="font-bold">{tr(s.name)}</span>
                  <span className="text-xs opacity-80">{playing === s.id ? tr({ ps: 'ودروئ', ur: 'روکیں', en: 'Tap to stop' }) : tr({ ps: 'واورئ', ur: 'سنیں', en: 'Play' })}</span>
                </button>
              ))}
            </div>
            <label className="flex items-center gap-3 mb-3">
              <span className="text-gray-700 w-20">{tr({ ps: 'غږ', ur: 'آواز', en: 'Volume' })}</span>
              <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => { const v = +e.target.value; setVolume(v); engine.current?.setVolume(v); }} className="flex-1 accent-[#245c48]" />
            </label>
            <Choice label={tr({ ps: 'خپله ودرېږي وروسته له', ur: 'خود بند ہو جائے بعد از', en: 'Stop automatically after' })} value={timer} onChange={setTimer}
              options={[5, 10, 20, 0].map((m) => ({ value: m, label: m ? tr({ ps: `${m} دقیقې`, ur: `${m} منٹ`, en: `${m} min` }) : tr({ ps: 'هېڅکله', ur: 'کبھی نہیں', en: 'Never' }) }))} />
            <p className="text-xs text-gray-500 mt-3" data-testid="sound-credits">{tr({ ps: 'غږونه وړیا او عامه ملکیت دي. ثبت کوونکي:', ur: 'یہ ریکارڈنگز مفت اور پبلک ڈومین ہیں۔ ریکارڈ کرنے والے:', en: 'Free, public-domain recordings by' })} <span lang="en" dir="ltr">ezwa, gluckose, felix.blume, kvgarlic</span></p>
          </section>

          <section className="mb-6">
            <Link href="/peaceful/let-go" data-testid="letgo-link" className="letgo-sky block rounded-3xl p-5 text-white">
              <h2 className="text-lg font-bold mb-1">{tr({ ps: 'اندېښنه لرې ته پرېږدئ', ur: 'پریشانی کو دور جانے دیں', en: 'Let a worry drift away' })}</h2>
              <p className="text-sm opacity-90">{tr({ ps: 'د فشار لپاره یوه دقیقه: یوه اندېښنه په یوه کوچنۍ رڼا کې کېږدئ او لرې ته یې پرېږدئ. هېڅ شی نه ساتل کېږي.', ur: 'دباؤ کے لیے ایک منٹ: ایک پریشانی کو چھوٹی سی روشنی میں رکھ کر دور جانے دیں۔ کچھ بھی محفوظ نہیں ہوتا۔', en: 'One minute for stress: put a worry into a small light and let it drift away. Nothing is saved.' })}</p>
            </Link>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ocean-700 mb-3">{tr({ ps: 'لارښود تمرینونه', ur: 'رہنمائی والی مشقیں', en: 'Guided practices' })}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {GUIDED.map((g) => (
                <button key={g.id} onClick={() => setGuided(g)} className="text-start glass-card rounded-2xl p-4 hover:border-calm-300">
                  <h3 className="font-bold text-ocean-700">{tr(g.title)}</h3>
                  <p className="text-sm text-gray-500">{tr(g.intro)}</p>
                  {g.note && <p className="text-sm text-calm-700 mt-1">{tr(g.note)}</p>}
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      <p className="text-xs text-gray-500 mt-6 leading-relaxed">{tr({
        ps: 'دا غږونه او تمرینونه د آرامۍ لپاره دي، د رواني ناروغیو درملنه نه ده. ټول اختیاري دي.',
        ur: 'یہ آوازیں اور مشقیں سکون کے لیے ہیں، ذہنی بیماری کا علاج نہیں۔ سب اختیاری ہیں۔',
        en: 'These sounds and practices are for relaxation. They do not treat mental illness. Everything here is optional.',
      })}</p>
    </div>
  );
}
