'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Choice from '@/components/games/Choice';
import GameNote from '@/components/games/GameNote';
import WinPopup from '@/components/games/WinPopup';
import { logActivity } from '@/lib/activity';
import Icon from '@/components/Icon';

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
  const [popup, setPopup] = useState(false);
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
      setPopup(true);
      logActivity('breathing');
    }
  }, [left, status, silence]);

  useEffect(() => () => { clear(); audio.current?.ctx.close().catch(() => {}); }, []);

  const mm = Math.max(0, Math.floor(left / 60));
  const ss = String(Math.max(0, left % 60)).padStart(2, '0');
  const big = phase === 'in';

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8" dir={dir}>
      <PageHeader title={{ ps: 'د ساه پوکاڼي', ur: 'سانس کے بلبلے', en: 'Breathing Bubbles' }} backHref="/games" icon="wind" />

      {status === 'setup' && (
        <div className="glass-card rounded-[1.75rem] p-5 sm:p-7">
          <div className="flex justify-center mb-6" aria-hidden="true">
            <span className="relative w-32 h-32 rounded-full bg-[#245c48] flex items-center justify-center">
              <span className="mini-breathe breath-orb absolute inset-4" />
            </span>
          </div>
          <p className="text-gray-700 mb-5 leading-relaxed">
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
            <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} className="w-5 h-5 accent-[#245c48]" />
            <span className="text-gray-700">{tr({ ps: 'نرم غږ', ur: 'ہلکی آواز', en: 'Gentle sound' })}</span>
          </label>
          <button data-testid="breath-start" onClick={start} className="btn btn-primary btn-lg w-full">
            {tr({ ps: 'پیل', ur: 'شروع کریں', en: 'Start' })}
          </button>
        </div>
      )}

      {(status === 'running' || status === 'paused' || status === 'done') && (
        <div className="band-forest relative overflow-hidden rounded-[2rem] px-5 py-8 sm:py-10 flex flex-col items-center text-center">
          <span className="grain" aria-hidden="true" />
          <div className="relative flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-[#dde9e1]">
            <Icon name="clock" className="w-4 h-4" />
            <span data-testid="breath-time" className="font-bold tabular-nums text-white" dir="ltr" aria-label={tr({ ps: 'پاتې وخت', ur: 'باقی وقت', en: 'Time left' })}>{mm}:{ss}</span>
          </div>
          <div className="relative h-72 w-72 sm:h-80 sm:w-80 flex items-center justify-center mt-4" aria-hidden="true">
            <span className="absolute inset-0 rounded-full border border-white/10" />
            <span className="absolute inset-6 rounded-full border border-white/10" />
            <div
              className="bubble breath-orb rounded-full flex items-center justify-center"
              style={{
                width: 240, height: 240,
                transform: `scale(${big ? 1 : 0.55})`,
                transitionDuration: `${status === 'paused' ? 0 : (big ? inhale : exhale)}s`,
              }}
            >
              <span className="text-4xl font-bold text-ocean-700 tabular-nums" dir="ltr">{Math.max(0, phaseLeft)}</span>
            </div>
          </div>
          <p className="relative text-2xl sm:text-3xl font-bold text-white mt-2" aria-live="polite">
            {status === 'done' ? tr({ ps: 'بشپړ شو', ur: 'مکمل', en: 'Complete' })
              : status === 'paused' ? tr({ ps: 'درول شوی', ur: 'رکا ہوا', en: 'Paused' })
              : phase === 'in' ? tr({ ps: 'ورو ساه واخلئ', ur: 'آہستہ سانس لیں', en: 'Breathe in' })
              : tr({ ps: 'ورو ساه پرېږدئ', ur: 'آہستہ سانس چھوڑیں', en: 'Breathe out' })}
          </p>
          <p className="relative text-sm text-[#c3dad3] mt-1">
            {tr({ ps: `${inhale} ثانیې ساه اخیستل، ${exhale} ثانیې پرېښودل`, ur: `${inhale} سیکنڈ سانس لیں، ${exhale} سیکنڈ چھوڑیں`, en: `In for ${inhale} seconds, out for ${exhale}` })}
          </p>
          {status === 'done' ? (
            <div className="relative flex flex-wrap justify-center gap-3 mt-6">
              <button onClick={() => setStatus('setup')} className="btn btn-light">{tr({ ps: 'بیا', ur: 'دوبارہ', en: 'Again' })}</button>
            </div>
          ) : (<>
          <div className="relative flex flex-wrap justify-center gap-3 mt-6">
            {status === 'running'
              ? <button data-testid="breath-pause" onClick={pause} className="btn btn-light"><Icon name="pause" className="w-4 h-4" />{tr({ ps: 'ودروئ', ur: 'وقفہ', en: 'Pause' })}</button>
              : <button data-testid="breath-resume" onClick={resume} className="btn btn-light"><Icon name="play" className="w-4 h-4" />{tr({ ps: 'دوام', ur: 'جاری رکھیں', en: 'Resume' })}</button>}
            <button data-testid="breath-stop" onClick={stop} className="btn border border-white/30 text-white hover:bg-white/10"><Icon name="exit" className="w-4 h-4 rtl:rotate-180" />{tr({ ps: 'بس', ur: 'بند کریں', en: 'Stop' })}</button>
          </div>
          <button type="button" data-testid="breath-sound" aria-pressed={sound} onClick={toggleSound}
            className="relative mt-3 text-sm font-bold text-white underline underline-offset-4">
            {sound ? tr({ ps: 'غږ بند کړئ', ur: 'آواز بند کریں', en: 'Mute sound' }) : tr({ ps: 'نرم غږ چالان کړئ', ur: 'ہلکی آواز چلائیں', en: 'Turn on gentle sound' })}
          </button>
          <p className="relative text-sm text-[#dde9e1] mt-4 max-w-xs">
            {tr({ ps: 'که سر مو ګرځي یا ناارامه یاست، ودرېږئ او عادي ساه واخلئ.', ur: 'اگر چکر آئے یا بے آرامی ہو تو رک جائیں اور عام سانس لیں۔', en: 'If you feel dizzy or uncomfortable, stop and breathe normally.' })}
          </p>
          </>)}
        </div>
      )}

      <WinPopup
        open={status === 'done' && popup}
        testId="breath-done"
        onClose={() => setPopup(false)}
        title={tr({ ps: 'ښه کار مو وکړ', ur: 'بہت خوب', en: 'Well done' })}
        message={tr({ ps: 'تاسو د ځان لپاره څو دقیقې وایستلې. ستاسو باغ ته یو څاڅکی اوبه ورزیاتې شوې.', ur: 'آپ نے اپنے لیے چند منٹ نکالے۔ آپ کے باغ کے لیے پانی کا ایک قطرہ مل گیا۔', en: 'You took a few minutes for yourself. Your garden earned a water drop.' })}
      >
        <button onClick={() => { setPopup(false); setStatus('setup'); }} className="btn btn-primary">{tr({ ps: 'بیا', ur: 'دوبارہ', en: 'Again' })}</button>
      </WinPopup>

      <GameNote />
    </div>
  );
}
