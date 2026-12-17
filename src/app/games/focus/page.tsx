'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Choice from '@/components/games/Choice';
import GameNote from '@/components/games/GameNote';
import WinPopup from '@/components/games/WinPopup';
import { pick, shuffle } from '@/lib/random';
import { logActivity } from '@/lib/activity';

type Mode = 'diff' | 'find' | 'odd';
type Level = 1 | 2 | 3;

/* ---------- Spot the differences ---------- */

type Item = { id: number; kind: 'tree' | 'flower' | 'cloud' | 'house' | 'bird' | 'stone'; x: number; y: number; color: string };
const COLORS = ['#3d8c4f', '#e85d5d', '#f2a7c3', '#f7c948', '#7aa7e0', '#a77ae0', '#f29e4c'];

function makeScene(n: number): Item[] {
  const kinds: Item['kind'][] = ['tree', 'flower', 'cloud', 'house', 'bird', 'stone'];
  const items: Item[] = [];
  let tries = 0;
  while (items.length < n && tries++ < 500) {
    const kind = kinds[items.length % kinds.length];
    const y = kind === 'cloud' || kind === 'bird' ? 18 + Math.random() * 40 : 95 + Math.random() * 85;
    const x = 18 + Math.random() * 164;
    if (items.some((it) => Math.hypot(it.x - x, it.y - y) < 30)) continue;
    items.push({ id: items.length, kind, x, y, color: kind === 'cloud' ? '#ffffff' : kind === 'stone' ? '#9aa5a1' : COLORS[Math.floor(Math.random() * COLORS.length)] });
  }
  return items;
}

function ItemShape({ it }: { it: Item }) {
  const { x, y, color } = it;
  switch (it.kind) {
    case 'tree': return <g transform={`translate(${x} ${y})`}><rect x={-2} y={0} width={4} height={12} fill="#6b5035" /><circle cy={-6} r={11} fill={color} /></g>;
    case 'flower': return <g transform={`translate(${x} ${y})`}><path d="M0 0 L0 10" stroke="#3d8c4f" strokeWidth={2} /><circle r={6} fill={color} /><circle r={2.5} fill="#fff4c7" /></g>;
    case 'cloud': return <g transform={`translate(${x} ${y})`}><ellipse rx={14} ry={7} fill={color} /><ellipse cx={-7} cy={-3} rx={7} ry={6} fill={color} /><ellipse cx={6} cy={-4} rx={8} ry={7} fill={color} /></g>;
    case 'house': return <g transform={`translate(${x} ${y})`}><rect x={-10} y={-8} width={20} height={16} fill="#e8d3b5" /><path d="M-13 -8 L0 -19 L13 -8Z" fill={color} /><rect x={-3} y={0} width={6} height={8} fill="#7a4a2e" /></g>;
    case 'bird': return <path d={`M${x - 8} ${y} q4 -5 8 0 q4 -5 8 0`} stroke={color} strokeWidth={2.5} fill="none" />;
    case 'stone': return <ellipse cx={x} cy={y} rx={9} ry={6} fill={color} />;
  }
}

function Differences({ level, onWin }: { level: Level; onWin: () => void }) {
  const { tr } = useLanguage();
  const count = [3, 5, 7][level - 1];
  const [left, setLeft] = useState<Item[]>([]);
  const [right, setRight] = useState<(Item | null)[]>([]);
  const [diffs, setDiffs] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [miss, setMiss] = useState(false);

  useEffect(() => {
    const base = makeScene([10, 13, 16][level - 1]);
    const changed = pick(base.map((b) => b.id), count);
    setLeft(base);
    setRight(base.map((it) => {
      if (!changed.includes(it.id)) return it;
      if (Math.random() < 0.35) return null; // missing on the right
      const other = COLORS.filter((c) => c !== it.color);
      return { ...it, color: it.kind === 'cloud' ? '#ffd2a8' : it.kind === 'stone' ? '#c9a27a' : other[Math.floor(Math.random() * other.length)] };
    }));
    setDiffs(changed);
    setFound([]);
  }, [level, count]);

  function tapItem(id: number) {
    if (diffs.includes(id) && !found.includes(id)) {
      const f = [...found, id];
      setFound(f);
      if (f.length === diffs.length) onWin();
    } else if (!diffs.includes(id)) {
      setMiss(true);
      setTimeout(() => setMiss(false), 800);
    }
  }

  const pic = (items: (Item | null)[], side: string) => (
    <svg viewBox="0 0 200 200" className="w-full rounded-2xl border border-[#e4e6dd] bg-[#e6f4f1]" role="img" aria-label={side}>
      <rect y={80} width={200} height={120} fill="#bfe3b8" />
      {left.map((base, i) => {
        const it = items[i];
        const isFound = found.includes(base.id);
        return (
          <g key={base.id} onClick={() => tapItem(base.id)} style={{ cursor: 'pointer' }} data-testid="diff-spot" data-diff={diffs.includes(base.id) ? '1' : '0'}>
            <circle cx={base.x} cy={base.y} r={15} fill="transparent" />
            {it && <ItemShape it={it} />}
            {isFound && <circle cx={base.x} cy={base.y} r={15} fill="none" stroke="#245c48" strokeWidth={3} />}
          </g>
        );
      })}
    </svg>
  );

  return (
    <div>
      <p className="text-gray-700 mb-3">{tr({ ps: `په دواړو انځورونو کې ${count} توپیرونه ومومئ. په توپیر کلیک وکړئ.`, ur: `دونوں تصویروں میں ${count} فرق تلاش کریں۔ فرق پر ٹیپ کریں۔`, en: `Find ${count} differences between the two pictures. Tap on each one.` })}</p>
      <div className="grid grid-cols-2 gap-2">{pic(left, 'A')}{pic(right, 'B')}</div>
      <p className="mt-3 text-ocean-700 font-bold" aria-live="polite">
        {found.length} / {count} {miss && <span className="text-gray-500 font-normal ms-2">{tr({ ps: 'دلته نه، بیا هڅه وکړئ', ur: 'یہاں نہیں، پھر کوشش کریں', en: 'Not there, try again' })}</span>}
      </p>
    </div>
  );
}

/* ---------- Find the object ---------- */

const SYMBOLS = ['🌼', '🍎', '🐟', '⭐', '🪶', '🦋', '🌙', '🐐', '🫖', '🔔', '🪁', '🍇'];

function FindObject({ level, onWin }: { level: Level; onWin: () => void }) {
  const { tr } = useLanguage();
  const cells = [12, 20, 30][level - 1];
  const rounds = 5;
  const [round, setRound] = useState(0);
  const [grid, setGrid] = useState<string[]>([]);
  const [target, setTarget] = useState('');
  const [wrong, setWrong] = useState(-1);

  // A new board is made in the same step as the round changes, so a quick
  // second tap can never count twice on the old board
  const newBoard = useCallback(() => {
    const t = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    const others = SYMBOLS.filter((s) => s !== t);
    setTarget(t);
    setGrid(shuffle([t, ...Array.from({ length: cells - 1 }, () => others[Math.floor(Math.random() * others.length)])]));
  }, [cells]);
  useEffect(() => { newBoard(); }, [newBoard]);

  function tap(i: number) {
    if (grid[i] === target) {
      if (round + 1 >= rounds) onWin();
      else { setRound(round + 1); newBoard(); }
    } else {
      setWrong(i);
      setTimeout(() => setWrong(-1), 600);
    }
  }

  return (
    <div>
      <p className="text-gray-700 mb-3">{tr({ ps: 'دا شی ومومئ:', ur: 'یہ چیز تلاش کریں:', en: 'Find this:' })} <span className="text-3xl align-middle" data-testid="find-target">{target}</span> <span className="text-sm text-gray-500">({round + 1}/{rounds})</span></p>
      <div className={`grid gap-2 ${cells > 20 ? 'grid-cols-6' : cells > 12 ? 'grid-cols-5' : 'grid-cols-4'}`}>
        {grid.map((s, i) => (
          <button key={`${round}-${i}`} data-testid="find-cell" data-s={s} onClick={() => tap(i)} className={`aspect-square text-2xl sm:text-3xl rounded-xl border ${wrong === i ? 'bg-sunset-100 border-sunset-300' : 'bg-white border-[#e4e6dd]'}`} aria-label={s}>{s}</button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Odd one out (colour attention) ---------- */

function OddOneOut({ level, onWin }: { level: Level; onWin: () => void }) {
  const { tr } = useLanguage();
  const rounds = 6;
  const [round, setRound] = useState(0);
  const [hue, setHue] = useState(150);
  const [odd, setOdd] = useState(0);
  const n = [9, 16, 25][level - 1];
  const delta = [18, 12, 8][level - 1] - Math.min(round, 4);

  const newBoard = useCallback(() => {
    setHue(Math.floor(Math.random() * 360));
    setOdd(Math.floor(Math.random() * n));
  }, [n]);
  useEffect(() => { newBoard(); }, [newBoard]);

  const [missed, setMissed] = useState(false);
  function tap(i: number) {
    if (i !== odd) { setMissed(true); setTimeout(() => setMissed(false), 900); return; }
    setMissed(false);
    if (round + 1 >= rounds) onWin();
    else { setRound(round + 1); newBoard(); }
  }

  return (
    <div>
      <p className="text-gray-700 mb-3">{tr({ ps: 'هغه دایره ومومئ چې رنګ یې لږ توپیر لري.', ur: 'وہ دائرہ تلاش کریں جس کا رنگ تھوڑا مختلف ہے۔', en: 'Find the circle whose colour is slightly different.' })} <span className="text-sm text-gray-500">({round + 1}/{rounds})</span></p>
      <div className="grid gap-2 max-w-sm" style={{ gridTemplateColumns: `repeat(${Math.sqrt(n)}, 1fr)` }}>
        {Array.from({ length: n }, (_, i) => (
          <button key={i} data-testid="odd-cell" data-odd={i === odd ? '1' : '0'} onClick={() => tap(i)} className="aspect-square rounded-full min-h-0" aria-label={`${i + 1}`}
            style={{ background: `hsl(${hue} 55% ${i === odd ? 60 + delta / 2 : 60}%)` }} />
        ))}
      </div>
      <p className="mt-3 text-ocean-700 font-bold" aria-live="polite">
        {round + 1} / {rounds}
        {missed && <span className="text-gray-500 font-normal ms-2">{tr({ ps: 'دا نه، بیا هڅه وکړئ', ur: 'یہ نہیں، پھر کوشش کریں', en: 'Not that one, try again' })}</span>}
      </p>
    </div>
  );
}

/* ---------- Page ---------- */

export default function FocusChallenge() {
  const { tr, dir } = useLanguage();
  const [mode, setMode] = useState<Mode>('diff');
  const [level, setLevel] = useState<Level>(1);
  const [playing, setPlaying] = useState(0); // key to restart
  const [won, setWon] = useState(false);
  const [popup, setPopup] = useState(false);

  function win() { setWon(true); setPopup(true); logActivity('focus'); }
  function again() { setWon(false); setPopup(false); setPlaying((p) => p + 1); }
  function otherGame() { setWon(false); setPopup(false); setPlaying(0); }

  const againLabel = tr({ ps: 'بیا', ur: 'دوبارہ', en: 'Again' });
  const otherLabel = tr({ ps: 'بله لوبه', ur: 'دوسرا کھیل', en: 'Other game' });

  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د پاملرنې ننګونه', ur: 'توجہ کا چیلنج', en: 'Focus Challenge' }} backHref="/games" />

      {!playing ? (
        <div className="glass-card rounded-3xl p-5">
          <Choice label={tr({ ps: 'لوبه', ur: 'کھیل', en: 'Game' })} value={mode} onChange={setMode} options={[
            { value: 'diff', label: tr({ ps: 'توپیرونه ومومئ', ur: 'فرق تلاش کریں', en: 'Spot the differences' }) },
            { value: 'find', label: tr({ ps: 'شی ومومئ', ur: 'چیز تلاش کریں', en: 'Find the object' }) },
            { value: 'odd', label: tr({ ps: 'جلا رنګ', ur: 'الگ رنگ', en: 'Odd colour out' }) },
          ]} />
          <Choice label={tr({ ps: 'کچه', ur: 'سطح', en: 'Level' })} value={level} onChange={setLevel} options={[
            { value: 1, label: tr({ ps: 'اسانه', ur: 'آسان', en: 'Easy' }) },
            { value: 2, label: tr({ ps: 'منځنۍ', ur: 'درمیانہ', en: 'Medium' }) },
            { value: 3, label: tr({ ps: 'ګرانه', ur: 'مشکل', en: 'Harder' }) },
          ]} />
          <p className="text-sm text-gray-500 mb-4">{tr({ ps: 'لنډه لوبه، شاوخوا یوه دوه دقیقې. هېڅ ساعت نشته.', ur: 'مختصر کھیل، تقریباً ایک دو منٹ۔ کوئی گھڑی نہیں۔', en: 'A short game, about a minute or two. No clock.' })}</p>
          <button data-testid="focus-start" onClick={() => { setWon(false); setPlaying((p) => p + 1); }} className="w-full bg-ocean-700 hover:bg-ocean-800 text-white py-4 rounded-full text-lg font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'پیل', ur: 'شروع کریں', en: 'Start' })}</button>
        </div>
      ) : (
        <div key={playing}>
          {/* The finished board stays visible behind the congratulations; it no longer reacts to taps */}
          <div inert={won} className={won ? 'pointer-events-none' : ''} data-testid="focus-board">
            {mode === 'diff' && <Differences level={level} onWin={win} />}
            {mode === 'find' && <FindObject level={level} onWin={win} />}
            {mode === 'odd' && <OddOneOut level={level} onWin={win} />}
          </div>
          {won && !popup ? (
            <div className="glass-card rounded-2xl p-4 mt-4 flex flex-wrap items-center gap-2" role="status">
              <p className="font-bold text-ocean-700 me-auto">{tr({ ps: 'ډېر ښه تمرکز!', ur: 'زبردست توجہ!', en: 'Great focus!' })}</p>
              <button onClick={again} className="btn btn-primary">{againLabel}</button>
              <button onClick={otherGame} className="btn btn-soft">{otherLabel}</button>
            </div>
          ) : (
            <button onClick={() => setPlaying(0)} className="mt-4 text-calm-600 font-semibold">{tr({ ps: 'ترتیبات', ur: 'سیٹنگز', en: 'Settings' })}</button>
          )}
          <WinPopup
            open={popup}
            testId="focus-won"
            onClose={() => setPopup(false)}
            title={tr({ ps: 'ډېر ښه تمرکز!', ur: 'زبردست توجہ!', en: 'Great focus!' })}
            message={tr({ ps: 'ستاسو باغ ته یو څاڅکی اوبه ورزیاتې شوې.', ur: 'آپ کے باغ کے لیے پانی کا ایک قطرہ مل گیا۔', en: 'Your garden earned a water drop.' })}
          >
            <button onClick={again} className="bg-ocean-700 text-white rounded-full px-6 py-3 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{againLabel}</button>
            <button onClick={otherGame} className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-6 py-3 font-bold">{otherLabel}</button>
          </WinPopup>
        </div>
      )}
      <GameNote />
    </div>
  );
}
