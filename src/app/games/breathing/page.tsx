'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Choice from '@/components/games/Choice';
import GameNote from '@/components/games/GameNote';
import { logActivity } from '@/lib/activity';

// Breathing Bubbles: breathe in while the bubble grows, out while it shrinks.
// There is never a breath-hold. Pace and length are adjustable.

const PACES = {
  slow: { inhale: 5, exhale: 6 },
  gentle: { inhale: 4, exhale: 5 },
  quick: { inhale: 3, exhale: 4 },
} as const;
type Pace = keyof typeof PACES;

type Status = 'setup' | 'running' | 'paused' | 'done';

export default function BreathingBubbles() {
  const { tr, dir } = useLanguage();
  const [minutes, setMinutes] = useState(2);
  const [pace, setPace] = useState<Pace>('gentle');
  const [sound, setSound] = useState(false);
  const [status, setStatus] = useState<Status>('setup');
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const [left, setLeft] = useState(0); // seconds left in session
  const [phaseLeft, setPhaseLeft] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const audio = useRef<{ ctx: AudioContext; gain: GainNode; osc: OscillatorNode } | null>(null);

  const { inhale, exhale } = PACES[pace];

  const tone = useCallback((p: 'in' | 'out', secs: number) => {
    if (!sound) return;
    try {
      if (!audio.current) {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        gain.gain.value = 0;
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        audio.current = { ctx, gain, osc };
      }
      const { ctx, gain, osc } = audio.current;
      const t = ctx.currentTime;
      osc.frequency.cancelScheduledValues(t);
      gain.gain.cancelScheduledValues(t);
      osc.frequency.setValueAtTime(p === 'in' ? 196 : 262, t);
      osc.frequency.linearRampToValueAtTime(p === 'in' ? 262 : 196, t + secs);
      gain.gain.setValueAtTime(gain.gain.value, t);
      gain.gain.linearRampToValueAtTime(0.05, t + 0.6);
      gain.gain.linearRampToValueAtTime(0.0, t + secs);
    } catch { /* audio not available: silent mode */ }
  }, [sound]);

  const silence = useCallback(() => {
    if (audio.current) {
      const { ctx, gain } = audio.current;
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(0, ctx.currentTime);
    }
  }, []);

  const clear = () => { if (timer.current) clearInterval(timer.current); timer.current = null; };

  // The session clock lives in a ref; React state only mirrors it for display
  const clock = useRef({ left: 0, phase: 'in' as 'in' | 'out', phaseLeft: 0 });
  const sync = () => { setLeft(clock.current.left); setPhase(clock.current.phase); setPhaseLeft(clock.current.phaseLeft); };

  const tick = useCallback(() => {
    const c = clock.current;
    c.left -= 1;
    c.phaseLeft -= 1;
    if (c.phaseLeft <= 0 && c.left > 0) {
      c.phase = c.phase === 'in' ? 'out' : 'in';
      c.phaseLeft = c.phase === 'in' ? inhale : exhale;
      tone(c.phase, c.phaseLeft);
    }
    sync();
  }, [inhale, exhale, tone]);

  function start() {
    clock.current = { left: minutes * 60, phase: 'in', phaseLeft: inhale };
    sync();
    setStatus('running');
    tone('in', inhale);
    clear();
    timer.current = setInterval(tick, 1000);
  }
  function pause() { clear(); silence(); setStatus('paused'); }
  function resume() { setStatus('running'); tone(phase, phaseLeft); clear(); timer.current = setInterval(tick, 1000); }
  function stop() { clear(); silence(); setStatus('setup'); }
  function toggleSound() {
    if (sound) silence();
    setSound(!sound);
  }
  // When sound is switched on mid-session, start the tone for the current phase
  useEffect(() => {
    if (sound && status === 'running') tone(clock.current.phase, clock.current.phaseLeft);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sound]);

  useEffect(() => {
    if (status === 'running' && left <= 0) {
      clear(); silence();
      setStatus('done');
      logActivity('breathing');
    }
  }, [left, status, silence]);

  useEffect(() => () => { clear(); audio.current?.ctx.close().catch(() => {}); }, []);

  const mm = Math.max(0, Math.floor(left / 60));
  const ss = String(Math.max(0, left % 60)).padStart(2, '0');
  const big = phase === 'in';

  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د ساه پوکاڼي', ur: 'سانس کے بلبلے', en: 'Breathing Bubbles' }} backHref="/games" />

      {status === 'setup' && (
        <div className="glass-card rounded-3xl p-5">
          <p className="text-gray-700 mb-4 leading-relaxed">
            {tr({
              ps: 'کله چې پوکاڼی لوی کیږي، ورو ساه واخلئ. کله چې کوچنی کیږي، ورو یې پرېږدئ. ساه هېڅکله مه ساتئ.',
              ur: 'جب بلبلہ بڑا ہو، آہستہ سانس اندر لیں۔ جب چھوٹا ہو، آہستہ باہر چھوڑیں۔ سانس کبھی نہ روکیں۔',
              en: 'As the bubble grows, breathe in slowly. As it shrinks, breathe out slowly. You never need to hold your breath.',
            })}
          </p>
          <Choice label={tr({ ps: 'موده', ur: 'دورانیہ', en: 'Length' })} value={minutes} onChange={setMinutes}
            options={[2, 3, 5].map((m) => ({ value: m, label: tr({ ps: `${m} دقیقې`, ur: `${m} منٹ`, en: `${m} min` }) }))} />
          <Choice label={tr({ ps: 'سرعت', ur: 'رفتار', en: 'Pace' })} value={pace} onChange={setPace}
            options={[
              { value: 'slow', label: tr({ ps: 'ورو', ur: 'آہستہ', en: 'Slow' }) },
              { value: 'gentle', label: tr({ ps: 'منځنۍ', ur: 'درمیانی', en: 'Gentle' }) },
              { value: 'quick', label: tr({ ps: 'لږ چټک', ur: 'تھوڑی تیز', en: 'Quicker' }) },
            ]} />
          <label className="flex items-center gap-3 mb-5 cursor-pointer">
            <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} className="w-5 h-5 accent-[#0a7f45]" />
            <span className="text-gray-700">{tr({ ps: 'نرم غږ', ur: 'ہلکی آواز', en: 'Gentle sound' })}</span>
          </label>
          <button data-testid="breath-start" onClick={start} className="w-full bg-calm-600 hover:bg-calm-700 text-white py-4 rounded-2xl text-lg font-bold">
            {tr({ ps: 'پیل', ur: 'شروع کریں', en: 'Start' })}
          </button>
        </div>
      )}

      {(status === 'running' || status === 'paused') && (
        <div className="flex flex-col items-center">
          <p data-testid="breath-time" className="text-gray-500 mb-2" dir="ltr" aria-label={tr({ ps: 'پاتې وخت', ur: 'باقی وقت', en: 'Time left' })}>{mm}:{ss}</p>
          <div className="h-72 w-72 flex items-center justify-center">
            <div
              className="bubble rounded-full flex items-center justify-center text-center"
              style={{
                width: 256, height: 256,
                transform: `scale(${big ? 1 : 0.55})`,
                transitionDuration: `${status === 'paused' ? 0 : (big ? inhale : exhale)}s`,
                background: 'radial-gradient(circle at 35% 30%, #ffffff 0%, #b5ddd5 45%, #84c5b9 100%)',
                boxShadow: '0 10px 40px rgba(0,88,82,0.18)',
              }}
              aria-hidden="true"
            />
          </div>
          <p className="text-2xl font-bold text-ocean-700 mt-2" aria-live="polite">
            {status === 'paused' ? tr({ ps: 'درول شوی', ur: 'رکا ہوا', en: 'Paused' })
              : phase === 'in' ? tr({ ps: 'ورو ساه واخلئ', ur: 'آہستہ سانس لیں', en: 'Breathe in' })
              : tr({ ps: 'ورو ساه پرېږدئ', ur: 'آہستہ سانس چھوڑیں', en: 'Breathe out' })}
          </p>
          <div className="flex gap-3 mt-6">
            {status === 'running'
              ? <button data-testid="breath-pause" onClick={pause} className="bg-white border border-[#dcebe2] text-ocean-700 rounded-2xl px-6 py-3 font-bold">{tr({ ps: 'ودروئ', ur: 'وقفہ', en: 'Pause' })}</button>
              : <button data-testid="breath-resume" onClick={resume} className="bg-calm-600 text-white rounded-2xl px-6 py-3 font-bold">{tr({ ps: 'دوام', ur: 'جاری رکھیں', en: 'Resume' })}</button>}
            <button data-testid="breath-stop" onClick={stop} className="bg-white border border-red-200 text-red-600 rounded-2xl px-6 py-3 font-bold">{tr({ ps: 'بس', ur: 'بند کریں', en: 'Stop' })}</button>
          </div>
          <button type="button" data-testid="breath-sound" aria-pressed={sound} onClick={toggleSound}
            className="mt-3 text-sm font-bold text-ocean-700 underline underline-offset-4">
            {sound ? tr({ ps: 'غږ بند کړئ', ur: 'آواز بند کریں', en: 'Mute sound' }) : tr({ ps: 'نرم غږ چالان کړئ', ur: 'ہلکی آواز چلائیں', en: 'Turn on gentle sound' })}
          </button>
          <p className="text-sm text-gray-500 mt-5 text-center max-w-xs">
            {tr({ ps: 'که سر مو ګرځي یا ناارامه یاست، ودرېږئ او عادي ساه واخلئ.', ur: 'اگر چکر آئے یا بے آرامی ہو تو رک جائیں اور عام سانس لیں۔', en: 'If you feel dizzy or uncomfortable, stop and breathe normally.' })}
          </p>
        </div>
      )}

      {status === 'done' && (
        <div className="glass-card rounded-3xl p-6 text-center" role="status">
          <p className="text-2xl font-bold text-ocean-700 mb-2">{tr({ ps: 'ښه کار مو وکړ', ur: 'بہت خوب', en: 'Well done' })}</p>
          <p className="text-gray-600 mb-4">{tr({ ps: 'تاسو د ځان لپاره څو دقیقې وایستلې. ستاسو باغ ته یو څاڅکی اوبه ورزیاتې شوې.', ur: 'آپ نے اپنے لیے چند منٹ نکالے۔ آپ کے باغ کے لیے پانی کا ایک قطرہ مل گیا۔', en: 'You took a few minutes for yourself. Your garden earned a water drop.' })}</p>
          <button onClick={() => setStatus('setup')} className="bg-calm-600 text-white rounded-2xl px-6 py-3 font-bold">{tr({ ps: 'بیا', ur: 'دوبارہ', en: 'Again' })}</button>
        </div>
      )}

      <GameNote />
    </div>
  );
}
