'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Choice from '@/components/games/Choice';
import GameNote from '@/components/games/GameNote';
import WinPopup from '@/components/games/WinPopup';
import { LANDSCAPES, svgUrl } from '@/data/landscapes';
import { shuffle } from '@/lib/random';
import { logActivity } from '@/lib/activity';

// Peaceful Puzzle: tap one piece, then another, to swap them.
// Tapping is easier than dragging on small phones and works with a keyboard.

export default function PeacefulPuzzle() {
  const { tr, dir } = useLanguage();
  const [sceneId, setSceneId] = useState('swat');
  const [size, setSize] = useState(3);
  const [order, setOrder] = useState<number[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [peek, setPeek] = useState(false);
  const [popup, setPopup] = useState(false);
  const scene = LANDSCAPES.find((l) => l.id === sceneId)!;
  const bg = svgUrl(scene.svg);

  function start() {
    let o = shuffle([...Array(size * size).keys()]);
    while (o.every((v, i) => v === i)) o = shuffle(o);
    setOrder(o);
    setSel(null);
  }

  function tap(i: number) {
    if (sel === null) { setSel(i); return; }
    if (sel === i) { setSel(null); return; }
    const o = [...order];
    [o[sel], o[i]] = [o[i], o[sel]];
    setOrder(o);
    setSel(null);
  }

  const solved = order.length > 0 && order.every((v, i) => v === i);
  useEffect(() => { if (solved) { logActivity('puzzle'); setPopup(true); } }, [solved]);

  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'آرامه پزل', ur: 'پرسکون پزل', en: 'Peaceful Puzzle' }} backHref="/games" />

      {order.length === 0 ? (
        <div className="glass-card rounded-3xl p-5">
          <p className="text-gray-700 mb-4">{tr({ ps: 'یوه ټوټه وټاکئ، بیا بله، او ځایونه یې بدل کړئ تر څو انځور بشپړ شي.', ur: 'ایک ٹکڑا چنیں، پھر دوسرا، اور ان کی جگہ بدلیں یہاں تک کہ تصویر مکمل ہو جائے۔', en: 'Tap a piece, then another, to swap them until the picture is whole.' })}</p>
          <Choice label={tr({ ps: 'انځور', ur: 'تصویر', en: 'Picture' })} value={sceneId} onChange={setSceneId}
            options={LANDSCAPES.map((l) => ({ value: l.id, label: tr(l.name) }))} />
          <div className="w-40 h-40 rounded-2xl mb-4 border border-[#e4e6dd]" style={{ backgroundImage: bg, backgroundSize: 'cover' }} role="img" aria-label={tr(scene.name)} />
          <Choice label={tr({ ps: 'کچه', ur: 'سطح', en: 'Level' })} value={size} onChange={setSize}
            options={[
              { value: 3, label: tr({ ps: 'اسانه (۹)', ur: 'آسان (۹)', en: 'Easy (9)' }) },
              { value: 4, label: tr({ ps: 'منځنۍ (۱۶)', ur: 'درمیانہ (۱۶)', en: 'Medium (16)' }) },
              { value: 5, label: tr({ ps: 'ګرانه (۲۵)', ur: 'مشکل (۲۵)', en: 'Harder (25)' }) },
            ]} />
          <button data-testid="puzzle-start" onClick={start} className="w-full bg-ocean-700 hover:bg-ocean-800 text-white py-4 rounded-full text-lg font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'پیل', ur: 'شروع کریں', en: 'Start' })}</button>
        </div>
      ) : (
        <>
          <div className="relative mx-auto w-full max-w-[420px] aspect-square">
            {/* The picture always reads left to right, even in Urdu and Pashto, so pieces must too */}
            <div dir="ltr" data-testid="puzzle-grid" className="grid w-full h-full gap-[2px] bg-[#e4e6dd] rounded-2xl overflow-hidden" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
              {order.map((piece, i) => {
                const r = Math.floor(piece / size), c = piece % size;
                return (
                  <button
                    key={i}
                    data-testid="puzzle-piece"
                    data-piece={piece}
                    onClick={() => tap(i)}
                    disabled={solved}
                    aria-label={`${tr({ ps: 'ټوټه', ur: 'ٹکڑا', en: 'Piece' })} ${i + 1}`}
                    aria-pressed={sel === i}
                    className={`min-h-0 w-full h-full ${sel === i ? 'ring-4 ring-inset ring-calm-400' : ''}`}
                    style={{
                      backgroundImage: bg,
                      backgroundSize: `${size * 100}% ${size * 100}%`,
                      backgroundPosition: `${(c / (size - 1)) * 100}% ${(r / (size - 1)) * 100}%`,
                    }}
                  />
                );
              })}
            </div>
            {peek && <div className="absolute inset-0 rounded-2xl" style={{ backgroundImage: bg, backgroundSize: 'cover' }} aria-hidden="true" />}
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button onPointerDown={() => setPeek(true)} onPointerUp={() => setPeek(false)} onPointerLeave={() => setPeek(false)} onClick={() => { setPeek(true); setTimeout(() => setPeek(false), 1500); }}
              className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-2xl px-4 py-2 font-semibold">
              {tr({ ps: 'بشپړ انځور وګورئ', ur: 'پوری تصویر دیکھیں', en: 'Peek at the picture' })}
            </button>
            <button data-testid="puzzle-shuffle" onClick={start} className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-2xl px-4 py-2 font-semibold">{tr({ ps: 'بیا ګډوډ کړئ', ur: 'دوبارہ ملائیں', en: 'Shuffle again' })}</button>
            <button onClick={() => setOrder([])} className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-2xl px-4 py-2 font-semibold">{tr({ ps: 'بل انځور', ur: 'دوسری تصویر', en: 'Another picture' })}</button>
          </div>
          {solved && !popup && (
            <p className="mt-4 font-bold text-ocean-700" role="status">{tr({ ps: 'ښکلی! انځور بشپړ شو.', ur: 'خوبصورت! تصویر مکمل ہو گئی۔', en: 'Beautiful! The picture is complete.' })}</p>
          )}
          {/* The finished picture stays on screen behind the congratulations */}
          <WinPopup
            open={solved && popup}
            testId="puzzle-solved"
            onClose={() => setPopup(false)}
            title={tr({ ps: 'ښکلی! انځور بشپړ شو.', ur: 'خوبصورت! تصویر مکمل ہو گئی۔', en: 'Beautiful! The picture is complete.' })}
            message={`${tr(scene.name)} · ${tr({ ps: 'ستاسو باغ ته یو څاڅکی اوبه.', ur: 'آپ کے باغ کے لیے ایک قطرہ۔', en: 'A water drop for your garden.' })}`}
          >
            <button onClick={() => { setPopup(false); start(); }} className="bg-ocean-700 text-white rounded-full px-6 py-3 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'بیا', ur: 'دوبارہ', en: 'Play again' })}</button>
            <button onClick={() => { setPopup(false); setOrder([]); }} className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-6 py-3 font-bold">{tr({ ps: 'بل انځور', ur: 'دوسری تصویر', en: 'Another picture' })}</button>
          </WinPopup>
        </>
      )}
      <GameNote />
    </div>
  );
}
