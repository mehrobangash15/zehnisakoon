// ZehniSakoon mark: calm mountains, a river and a soft sun, inspired by KP valleys.
// Deliberately no leaf and no religious symbol.
export default function BrandMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#005852" />
      <circle cx="42" cy="22" r="6" fill="#f3ede1" />
      <path d="M6 44 L22 26 L31 36 L40 27 L58 44 Z" fill="#7cc492" />
      <path d="M22 26 L26.5 31 L24 33 L20.5 29.5 Z" fill="#e2f2e7" />
      <path d="M40 27 L44 31.5 L41.5 33 L38.5 30 Z" fill="#e2f2e7" />
      <path d="M2 46 C14 42, 22 50, 32 46 S50 42, 62 46 L62 50 C50 46, 44 54, 32 50 S14 46, 2 50 Z" fill="#b5ddd5" />
    </svg>
  );
}
