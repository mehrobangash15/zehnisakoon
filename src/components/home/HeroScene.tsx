// Original illustration: layered valley mountains (inspired by Swat and Kaghan),
// a slow river, drifting clouds and a soft sun. Pure SVG, no image download.
// Only transform/opacity animate, and all motion stops for reduced-motion users.
export default function HeroScene({ className = '' }: { className?: string }) {
  const wave = 'M0 10 C 25 4, 50 16, 75 10 S 125 4, 150 10 S 200 16, 225 10 S 275 4, 300 10';
  return (
    <svg viewBox="0 0 400 260" className={`scene-anim ${className}`} role="presentation" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4f2ee" />
          <stop offset="1" stopColor="#f7f3e8" />
        </linearGradient>
        <radialGradient id="hs-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fbe6b8" stopOpacity=".9" />
          <stop offset="1" stopColor="#fbe6b8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd3c8" />
          <stop offset="1" stopColor="#6fb8aa" />
        </linearGradient>
        <clipPath id="hs-river-clip"><path d="M0 214 C 90 200, 170 226, 250 212 S 360 200, 400 210 L400 260 L0 260 Z" /></clipPath>
      </defs>

      <rect width="400" height="260" fill="url(#hs-sky)" />

      {/* Sun with a slow glow */}
      <circle className="scene-sun-glow" cx="292" cy="78" r="54" fill="url(#hs-sun)" />
      <circle cx="292" cy="78" r="20" fill="#f6dc9f" />

      {/* Clouds */}
      <g className="scene-cloud" opacity=".9">
        <path d="M60 64 a14 14 0 0 1 26 -6 a11 11 0 0 1 19 6 a9 9 0 0 1 -1 18 h-41 a9 9 0 0 1 -3 -18 z" fill="#fff" />
      </g>
      <g className="scene-cloud slow" opacity=".75">
        <path d="M200 40 a10 10 0 0 1 19 -4 a8 8 0 0 1 14 5 a7 7 0 0 1 -1 13 h-30 a7 7 0 0 1 -2 -14 z" fill="#fff" />
      </g>

      {/* Birds */}
      <g className="scene-bird" stroke="#3f6d66" strokeWidth="1.6" fill="none" strokeLinecap="round">
        <path d="M140 92 q5 -5 10 0 q5 -5 10 0" />
        <path d="M166 80 q4 -4 8 0 q4 -4 8 0" />
      </g>

      {/* Far mountains with snow */}
      <path d="M0 170 L58 104 L96 140 L150 86 L206 146 L250 112 L318 160 L360 128 L400 150 L400 260 L0 260 Z" fill="#b5ddd5" />
      <path d="M150 86 L166 103 L158 108 L150 100 L142 107 L136 101 Z" fill="#f6faf8" />
      <path d="M58 104 L72 120 L63 123 L56 116 L49 120 Z" fill="#f6faf8" />
      <path d="M250 112 L263 125 L255 128 L249 122 L243 126 L238 123 Z" fill="#f6faf8" />

      {/* Near hills */}
      <path d="M0 196 C 60 160, 110 170, 160 186 S 270 150, 330 172 S 390 180, 400 176 L400 260 L0 260 Z" fill="#7cc492" />
      <path d="M0 214 C 70 190, 140 198, 210 206 S 340 188, 400 200 L400 260 L0 260 Z" fill="#3f9e8f" />

      {/* River: a wide, gently flowing band */}
      <g clipPath="url(#hs-river-clip)">
        <rect y="198" width="400" height="62" fill="url(#hs-river)" />
        <g className="scene-river" stroke="#e8f6f2" strokeWidth="2" fill="none" opacity=".8" strokeLinecap="round">
          <path d={wave} transform="translate(0 214)" />
          <path d={wave} transform="translate(300 214)" />
          <path d={wave} transform="translate(40 232) scale(1 .8)" />
          <path d={wave} transform="translate(340 232) scale(1 .8)" />
        </g>
      </g>
    </svg>
  );
}
