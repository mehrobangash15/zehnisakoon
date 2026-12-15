// Small abstract nature illustrations for article cards. Pure SVG, no images, no text,
// so they load instantly, work offline and read the same in every language.

type Motif = 'moon' | 'sun' | 'waves' | 'dawn' | 'arches' | 'circles' | 'rings' | 'path' | 'drops';

const STYLE: Record<string, { bg: string; a: string; b: string; motif: Motif }> = {
  sleep: { bg: '#e2e9ec', a: '#2c5866', b: '#a9c2c9', motif: 'moon' },
  stress: { bg: '#f4ecdb', a: '#c29a55', b: '#e6d3ab', motif: 'sun' },
  anxiety: { bg: '#e0ece8', a: '#4d8174', b: '#a7c8be', motif: 'waves' },
  depression: { bg: '#f3eadc', a: '#c49a5c', b: '#e7d4b2', motif: 'dawn' },
  grief: { bg: '#eee8ee', a: '#7b5f80', b: '#d3c5d5', motif: 'drops' },
  trauma: { bg: '#e3ede0', a: '#4f6b4c', b: '#bcd0b8', motif: 'arches' },
  emotional: { bg: '#f1e6e0', a: '#b06f5a', b: '#e7c7ba', motif: 'circles' },
  family: { bg: '#e0ece8', a: '#245c48', b: '#9cc0b6', motif: 'circles' },
  parenting: { bg: '#f4ecdb', a: '#8f6f3f', b: '#e3d1ae', motif: 'circles' },
  substance: { bg: '#ebede7', a: '#46524c', b: '#c9cfc6', motif: 'path' },
  'seek-help': { bg: '#e0ece8', a: '#245c48', b: '#a8bea5', motif: 'arches' },
  women: { bg: '#eee8ee', a: '#7b5f80', b: '#d3c5d5', motif: 'rings' },
  youth: { bg: '#e2ecef', a: '#2c5866', b: '#b7cdd4', motif: 'path' },
  kp: { bg: '#e3ede0', a: '#4f6b4c', b: '#bcd0b8', motif: 'dawn' },
};

export default function ArticleArt({ cat, className = '' }: { cat: string; className?: string }) {
  const s = STYLE[cat] ?? STYLE.anxiety;
  return (
    <svg viewBox="0 0 320 180" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="180" fill={s.bg} />
      <circle cx="270" cy="20" r="70" fill="#fff" opacity=".35" />
      {s.motif === 'moon' && (
        <g>
          <circle cx="200" cy="78" r="34" fill={s.a} />
          <circle cx="214" cy="68" r="30" fill={s.bg} />
          {[[90, 50], [120, 90], [70, 110], [250, 120], [150, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 2.5 : 3.5} fill={s.a} opacity=".55" />)}
          <path d="M0 150 Q80 128 160 146 T320 140 V180 H0Z" fill={s.b} />
        </g>
      )}
      {s.motif === 'sun' && (
        <g>
          {[64, 48, 32].map((r, i) => <circle key={r} cx="160" cy="96" r={r} fill="none" stroke={s.a} strokeOpacity={0.2 + i * 0.2} strokeWidth="2" />)}
          <circle cx="160" cy="96" r="20" fill={s.a} />
          <path d="M0 160 Q160 130 320 160 V180 H0Z" fill={s.b} />
        </g>
      )}
      {s.motif === 'waves' && (
        <g fill="none" strokeLinecap="round" strokeWidth="5">
          {[60, 88, 116, 144].map((y, i) => <path key={y} d={`M-10 ${y} Q40 ${y - 18} 90 ${y} T190 ${y} T290 ${y} T390 ${y}`} stroke={i % 2 ? s.b : s.a} strokeOpacity={i % 2 ? 1 : 0.7} />)}
        </g>
      )}
      {s.motif === 'dawn' && (
        <g>
          <circle cx="160" cy="138" r="46" fill={s.a} opacity=".85" />
          {[-60, -30, 0, 30, 60].map((d) => <line key={d} x1="160" y1="138" x2={160 + Math.sin((d * Math.PI) / 180) * 84} y2={138 - Math.cos((d * Math.PI) / 180) * 84} stroke={s.a} strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />)}
          <rect x="0" y="138" width="320" height="42" fill={s.b} />
        </g>
      )}
      {s.motif === 'arches' && (
        <g fill="none" strokeWidth="10" strokeLinecap="round">
          <path d="M100 180 V120 A60 60 0 0 1 220 120 V180" stroke={s.b} />
          <path d="M126 180 V124 A34 34 0 0 1 194 124 V180" stroke={s.a} strokeOpacity=".75" />
          <circle cx="160" cy="132" r="10" fill={s.a} stroke="none" />
        </g>
      )}
      {s.motif === 'circles' && (
        <g>
          <circle cx="132" cy="96" r="44" fill={s.b} />
          <circle cx="188" cy="96" r="44" fill={s.a} opacity=".55" />
          <circle cx="160" cy="62" r="22" fill={s.a} opacity=".35" />
        </g>
      )}
      {s.motif === 'rings' && (
        <g fill="none" strokeWidth="3">
          {[20, 38, 56, 74].map((r, i) => <circle key={r} cx="160" cy="96" r={r} stroke={i % 2 ? s.b : s.a} strokeOpacity={i % 2 ? 1 : 0.6} />)}
          <circle cx="160" cy="96" r="8" fill={s.a} stroke="none" />
        </g>
      )}
      {s.motif === 'path' && (
        <g fill="none" strokeLinecap="round">
          <path d="M30 160 C110 160 90 90 170 90 S260 40 300 30" stroke={s.b} strokeWidth="14" />
          <path d="M30 160 C110 160 90 90 170 90 S260 40 300 30" stroke={s.a} strokeWidth="3" strokeDasharray="2 12" />
          <circle cx="300" cy="30" r="9" fill={s.a} stroke="none" />
        </g>
      )}
      {s.motif === 'drops' && (
        <g>
          {[[120, 70, 1], [170, 100, 1.3], [215, 64, 0.8]].map(([x, y, k], i) => (
            <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M0 -26 C14 -6 20 4 20 14 A20 20 0 0 1 -20 14 C-20 4 -14 -6 0 -26Z" fill={i === 1 ? s.a : s.b} opacity={i === 1 ? 0.7 : 1} />
          ))}
          <path d="M0 160 Q160 140 320 160 V180 H0Z" fill={s.b} />
        </g>
      )}
    </svg>
  );
}
