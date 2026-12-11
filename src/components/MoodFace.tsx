// Calm drawn faces for the mood tracker, in the logo's teal

const FILLS: Record<number, string> = {
  5: '#bfe5c9',
  4: '#d6efe0',
  3: '#eaf1ec',
  2: '#ede6d8',
  1: '#e9d7cf',
};

// Mouth shape for each score, from a wide smile to a gentle frown
const MOUTHS: Record<number, string> = {
  5: 'M15 27 Q24 36 33 27',
  4: 'M16 28 Q24 33 32 28',
  3: 'M17 30 L31 30',
  2: 'M16 32 Q24 27 32 32',
  1: 'M15 33 Q24 25 33 33',
};

export default function MoodFace({ score, className = 'w-12 h-12' }: { score: number; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill={FILLS[score] ?? FILLS[3]} />
      <circle cx="17.5" cy="19.5" r="2.2" fill="#005852" />
      <circle cx="30.5" cy="19.5" r="2.2" fill="#005852" />
      {score === 1 && (
        <path d="M14 15.5 L20 14 M34 15.5 L28 14" stroke="#005852" strokeWidth="1.6" strokeLinecap="round" />
      )}
      <path d={MOUTHS[score] ?? MOUTHS[3]} stroke="#005852" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
