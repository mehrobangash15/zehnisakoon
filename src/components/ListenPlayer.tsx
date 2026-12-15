'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import Icon from './Icon';

// Reads text aloud with the phone's own text-to-speech voice. Nothing is sent
// anywhere. If the phone has no voice for the chosen language we say so
// honestly instead of reading Pashto with an English voice.
// When a recorded file exists (audioUrl), a normal audio player is shown
// instead, with a download link for listening offline.

const VOICE_PREFIX = { ps: 'ps', ur: 'ur', en: 'en' } as const;
const SPEEDS = [0.75, 1, 1.25];

function chunks(text: string) {
  // Short pieces: some browsers stop long utterances after ~15 seconds.
  return text
    .replace(/•/g, '')
    .split(/(?<=[.!?۔؟\n])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function ListenPlayer({ text, audioUrl }: { text: string; audioUrl?: string }) {
  const { lang, tr } = useLanguage();
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null | undefined>(undefined);
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [rate, setRate] = useState(1);
  const queue = useRef<string[]>([]);
  const stopped = useRef(false);

  // Find a voice for the current language (voices load asynchronously).
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) { setVoice(null); return; }
    const find = () => {
      const all = window.speechSynthesis.getVoices();
      if (!all.length) return;
      setVoice(all.find((v) => v.lang.toLowerCase().startsWith(VOICE_PREFIX[lang])) ?? null);
    };
    find();
    window.speechSynthesis.addEventListener('voiceschanged', find);
    const t = setTimeout(() => setVoice((v) => (v === undefined ? null : v)), 1500);
    return () => { window.speechSynthesis.removeEventListener('voiceschanged', find); clearTimeout(t); };
  }, [lang]);

  // Stop speaking when leaving the page or changing language.
  useEffect(() => () => { stopped.current = true; if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }, [lang]);

  const speakNext = () => {
    const next = queue.current.shift();
    if (!next || stopped.current) { setState('idle'); return; }
    const u = new SpeechSynthesisUtterance(next);
    if (voice) { u.voice = voice; u.lang = voice.lang; }
    u.rate = rate;
    u.onend = speakNext;
    u.onerror = () => setState('idle');
    window.speechSynthesis.speak(u);
  };

  const play = () => {
    const s = window.speechSynthesis;
    if (state === 'paused') { s.resume(); setState('playing'); return; }
    s.cancel();
    stopped.current = false;
    queue.current = chunks(text);
    setState('playing');
    speakNext();
  };
  const pause = () => { window.speechSynthesis.pause(); setState('paused'); };
  const stop = () => { stopped.current = true; window.speechSynthesis.cancel(); setState('idle'); };

  if (audioUrl) {
    return (
      <div className="glass-card rounded-2xl p-4">
        <audio controls preload="none" src={audioUrl} className="w-full" />
        <a href={audioUrl} download className="inline-block mt-2 text-sm text-ocean-700 underline">
          {tr({ ps: 'غږ ډاونلوډ کړئ', ur: 'آڈیو ڈاؤن لوڈ کریں', en: 'Download audio' })}
        </a>
      </div>
    );
  }

  if (voice === undefined) return null;

  if (voice === null) {
    return (
      <p className="glass-card rounded-2xl p-4 text-sm text-gray-600 leading-relaxed" data-testid="no-voice">
        <Icon name="headphones" className="w-4 h-4 inline me-1 align-[-2px]" />
        {tr({
          ps: 'ستاسو په ټیلیفون کې د پښتو غږ نشته، نو اوس دا متن اورېدل کېدای نشي. ثبت شوي پښتو غږونه پلان کې دي.',
          ur: 'آپ کے فون میں اردو آواز موجود نہیں، اس لیے یہ متن ابھی سنا نہیں جا سکتا۔ ریکارڈ شدہ آڈیو منصوبے میں شامل ہے۔',
          en: 'Your phone has no voice for this language, so this text cannot be read aloud yet. Recorded audio is planned.',
        })}
      </p>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-3 flex flex-wrap items-center gap-2" data-testid="listen">
      {state === 'playing' ? (
        <button onClick={pause} className="inline-flex items-center gap-2 rounded-full bg-ocean-700 text-white px-4 py-2 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">
          <span aria-hidden="true">❚❚</span>{tr({ ps: 'ودروئ', ur: 'روکیں', en: 'Pause' })}
        </button>
      ) : (
        <button onClick={play} className="inline-flex items-center gap-2 rounded-full bg-ocean-700 text-white px-4 py-2 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">
          <Icon name="headphones" className="w-4 h-4" />
          {state === 'paused' ? tr({ ps: 'دوام', ur: 'جاری رکھیں', en: 'Resume' }) : tr({ ps: 'واورئ', ur: 'سنیں', en: 'Listen' })}
        </button>
      )}
      {state !== 'idle' && (
        <button onClick={stop} className="rounded-2xl border border-[#e4e6dd] bg-white px-3 py-2 text-sm">
          {tr({ ps: 'بس', ur: 'بند کریں', en: 'Stop' })}
        </button>
      )}
      <label className="ms-auto text-sm text-gray-600 flex items-center gap-1">
        {tr({ ps: 'چټکتیا', ur: 'رفتار', en: 'Speed' })}
        <select
          value={rate}
          onChange={(e) => { setRate(Number(e.target.value)); if (state !== 'idle') stop(); }}
          className="rounded-xl border border-[#e4e6dd] bg-white px-2 py-1"
        >
          {SPEEDS.map((s) => <option key={s} value={s}>{s}×</option>)}
        </select>
      </label>
      <p className="w-full text-[11px] text-gray-500">
        {tr({ ps: 'ستاسو د ټیلیفون غږ کارول کیږي. لاندې متن د لیکلي نسخې په توګه شته.', ur: 'آپ کے فون کی آواز استعمال ہو رہی ہے۔ نیچے کا متن تحریری نسخہ ہے۔', en: 'Uses your phone’s built-in voice. The text below is the transcript.' })}
      </p>
    </div>
  );
}

