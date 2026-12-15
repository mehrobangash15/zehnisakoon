// Calm drawn faces for the mood check-in: a soft tinted disc, simple features, no cartoon extras.
// Shape (mouth and eyes) changes with the mood, so the meaning never depends on colour alone.

const TINTS: Record<number, [string, string]> = {
  5: ['#e2eedb', '#bcd6b4'],
  4: ['#e6f0ec', '#c3dad3'],
  3: ['#f1f0e8', '#dedbcc'],
  2: ['#f3ebdc', '#e3d1ae'],
  1: ['#f5e5de', '#e3c0b2'],
};

const MOUTHS: Record<number, string> = {
  5: 'M15.5 27 Q24 37 32.5 27',
  4: 'M16.5 28.5 Q24 34 31.5 28.5',
  3: 'M17.5 30.5 L30.5 30.5',
  2: 'M17 32.5 Q24 28 31 32.5',
  1: 'M16 33.5 Q24 26 32 33.5',
};

const INK = '#263a32';

export default function MoodFace({ score, className = 'w-12 h-12' }: { score: number; className?: string }) {
  const [a, b] = TINTS[score] ?? TINTS[3];
  const id = `mf${score}`;
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill={`url(#${id})`} />
      {score === 5 ? (
        <>
          <path d="M14.5 20.5 Q17.5 17 20.5 20.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M27.5 20.5 Q30.5 17 33.5 20.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="17.5" cy="20" r="2.3" fill={INK} />
          <circle cx="30.5" cy="20" r="2.3" fill={INK} />
        </>
      )}
      {score >= 4 && (
        <>
          <circle cx="12.5" cy="27" r="3" fill="#e9b8a6" opacity=".45" />
          <circle cx="35.5" cy="27" r="3" fill="#e9b8a6" opacity=".45" />
        </>
      )}
      {score <= 2 && (
        <path d={score === 1 ? 'M13.5 15.5 L20 13.8 M34.5 15.5 L28 13.8' : 'M14.5 15.8 L20 15 M33.5 15.8 L28 15'} stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      )}
      <path d={MOUTHS[score] ?? MOUTHS[3]} stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
