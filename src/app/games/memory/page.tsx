'use client';

import { useEffect, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Choice from '@/components/games/Choice';
import GameNote from '@/components/games/GameNote';
import { pick, shuffle } from '@/lib/random';
import { logActivity } from '@/lib/activity';

// Memory Match: no timer, no score pressure. Just turn cards and find pairs.

const THEMES: Record<string, { label: L; items: string[] }> = {
  flowers: { label: { ps: 'ګلونه', ur: 'پھول', en: 'Flowers' }, items: ['🌷', '🌹', '🌻', '🌼', '🌸', '💐', '🪻', '🌺', '🏵️', '🪷', '🥀', '🌾'] },
  animals: { label: { ps: 'څاروي', ur: 'جانور', en: 'Animals' }, items: ['🐐', '🐑', '🐄', '🐎', '🐓', '🦅', '🦜', '🐈', '🐇', '🦋', '🐟', '🐢'] },
  nature: { label: { ps: 'طبیعت', ur: 'فطرت', en: 'Nature' }, items: ['🌲', '🌳', '🌾', '🌙', '⭐', '☀️', '🌈', '❄️', '🌧️', '💧', '🍄', '🪨'] },
  landscapes: { label: { ps: 'منظرې', ur: 'مناظر', en: 'Landscapes' }, items: ['🏔️', '⛰️', '🏞️', '🌄', '🌅', '🏕️', '🌋', '🏜️', '🌊', '🌌', '🌇', '🛤️'] },
  culture: { label: { ps: 'کلتور', ur: 'ثقافت', en: 'Culture' }, items: ['🫖', '🏺', '🧣', '🪕', '🥘', '🫓', '🍇', '🍑', '🧶', '🪁', '🚚', '🪡'] },
};

const LEVELS = { easy: 6, medium: 8, hard: 12 } as const;
type Level = keyof typeof LEVELS;

type Card = { id: number; face: string; matched: boolean };

export default function MemoryMatch() {
  const { tr, dir } = useLanguage();
  const [theme, setTheme] = useState('flowers');
  const [level, setLevel] = useState<Level>('easy');
  const [cards, setCards] = useState<Card[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [playing, setPlaying] = useState(false);

  function newGame() {
    const faces = pick(THEMES[theme].items, LEVELS[level]);
    setCards(shuffle([...faces, ...faces]).map((face, id) => ({ id, face, matched: false })));
    setOpen([]);
    setMoves(0);
    setPlaying(true);
  }

  function flip(i: number) {
    if (open.length === 2 || open.includes(i) || cards[i].matched) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (cards[a].face === cards[b].face) {
        setCards((cs) => cs.map((c, k) => (k === a || k === b ? { ...c, matched: true } : c)));
        setOpen([]);
      } else {
        setTimeout(() => setOpen([]), 900);
      }
    }
  }

  const won = playing && cards.length > 0 && cards.every((c) => c.matched);
  useEffect(() => { if (won) logActivity('memory'); }, [won]);

  const cols = level === 'hard' ? 'grid-cols-4 sm:grid-cols-6' : 'grid-cols-4';

  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د حافظې جوړې', ur: 'یادداشت کے جوڑے', en: 'Memory Match' }} backHref="/games" />

      {!playing ? (
        <div className="glass-card rounded-3xl p-5">
          <p className="text-gray-700 mb-4">{tr({ ps: 'کارتونه واړوئ او ورته جوړې ومومئ. هېڅ ساعت نشته، په خپل وخت یې وکړئ.', ur: 'کارڈ پلٹیں اور ایک جیسے جوڑے تلاش کریں۔ کوئی گھڑی نہیں، اپنے وقت پر کھیلیں۔', en: 'Turn the cards over and find the matching pairs. There is no clock, so take your time.' })}</p>
          <Choice label={tr({ ps: 'موضوع', ur: 'موضوع', en: 'Theme' })} value={theme} onChange={setTheme}
            options={Object.entries(THEMES).map(([k, v]) => ({ value: k, label: tr(v.label) }))} />
          <Choice label={tr({ ps: 'کچه', ur: 'سطح', en: 'Level' })} value={level} onChange={setLevel}
            options={[
              { value: 'easy', label: tr({ ps: 'اسانه', ur: 'آسان', en: 'Easy' }) },
              { value: 'medium', label: tr({ ps: 'منځنۍ', ur: 'درمیانہ', en: 'Medium' }) },
              { value: 'hard', label: tr({ ps: 'ګرانه', ur: 'مشکل', en: 'Harder' }) },
            ]} />
          <button data-testid="memory-start" onClick={newGame} className="w-full bg-ocean-700 hover:bg-ocean-800 text-white py-4 rounded-full text-lg font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'پیل', ur: 'شروع کریں', en: 'Start' })}</button>
        </div>
      ) : (
        <>
          <div className={`grid ${cols} gap-2`}>
            {cards.map((c, i) => {
              const shown = c.matched || open.includes(i);
              return (
                <button
                  key={c.id}
                  data-testid="memory-card"
                  data-face={c.face}
                  data-matched={c.matched}
                  onClick={() => flip(i)}
                  aria-label={shown ? c.face : tr({ ps: 'پټ کارت', ur: 'چھپا کارڈ', en: 'Hidden card' })}
                  className={`aspect-square rounded-2xl text-3xl sm:text-4xl flex items-center justify-center border transition-colors ${
                    c.matched ? 'bg-calm-50 border-calm-200' : shown ? 'bg-white border-calm-300' : 'bg-ocean-600 border-ocean-700'
                  }`}
                >
                  {shown ? c.face : <span className="w-3 h-3 rounded-full bg-ocean-300" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-gray-500 mt-3">{tr({ ps: `هڅې: ${moves}`, ur: `باریاں: ${moves}`, en: `Turns: ${moves}` })}</p>
          {won && (
            <div className="glass-card rounded-3xl p-5 mt-4 text-center pop-in" role="status" data-testid="memory-won">
              <p className="text-xl font-bold text-ocean-700 mb-1">{tr({ ps: 'ټولې جوړې مو وموندلې!', ur: 'آپ نے تمام جوڑے ڈھونڈ لیے!', en: 'You found every pair!' })}</p>
              <p className="text-gray-600 mb-3">{tr({ ps: 'ستاسو باغ ته یو څاڅکی اوبه ورزیاتې شوې.', ur: 'آپ کے باغ کے لیے پانی کا ایک قطرہ مل گیا۔', en: 'Your garden earned a water drop.' })}</p>
              <button onClick={newGame} className="bg-ocean-700 text-white rounded-full px-6 py-3 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'بیا', ur: 'دوبارہ', en: 'Play again' })}</button>
            </div>
          )}
          <button onClick={() => setPlaying(false)} className="mt-4 text-calm-600 font-semibold">{tr({ ps: 'ترتیبات', ur: 'سیٹنگز', en: 'Settings' })}</button>
        </>
      )}
      <GameNote />
    </div>
  );
}
