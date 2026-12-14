import type { L } from '@/lib/LanguageContext';

// Original illustrations drawn for ZehniSakoon (no third-party images),
// inspired by Khyber Pakhtunkhwa landscapes. Square 400x400 SVG.

const pine = (x: number, y: number, s = 1, c = '#1f6b4a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="0" width="4" height="10" fill="#5b4632"/><path d="M0 -34 L14 -10 L6 -10 L18 6 L-18 6 L-6 -10 L-14 -10 Z" fill="${c}"/></g>`;
const roundTree = (x: number, y: number, s = 1, c = '#3d8c4f') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2.5" y="0" width="5" height="16" fill="#6b5035"/><circle cx="0" cy="-8" r="16" fill="${c}"/><circle cx="-9" cy="-2" r="10" fill="${c}"/><circle cx="9" cy="-2" r="10" fill="${c}"/></g>`;
const flower = (x: number, y: number, c: string) =>
  `<g transform="translate(${x} ${y})"><path d="M0 0 L0 12" stroke="#3d8c4f" stroke-width="2"/><circle cx="-4" cy="0" r="4" fill="${c}"/><circle cx="4" cy="0" r="4" fill="${c}"/><circle cx="0" cy="-4" r="4" fill="${c}"/><circle cx="0" cy="4" r="4" fill="${c}"/><circle r="2.5" fill="#f5d76e"/></g>`;
const bird = (x: number, y: number) => `<path d="M${x - 8} ${y} q4 -5 8 0 q4 -5 8 0" stroke="#33524c" stroke-width="2" fill="none"/>`;
const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${body}</svg>`;

const SWAT = svg(`
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d8ee"/><stop offset="1" stop-color="#e6f4f1"/></linearGradient></defs>
<rect width="400" height="400" fill="url(#s)"/>
<circle cx="320" cy="70" r="26" fill="#fff4c7"/>
<path d="M0 190 L70 90 L120 150 L190 60 L260 150 L320 100 L400 180 L400 260 L0 260Z" fill="#7b97a8"/>
<path d="M190 60 L212 92 L200 98 L186 88 L172 96 Z M70 90 L86 112 L74 116 L62 104 Z M320 100 L336 120 L322 124 L310 114 Z" fill="#ffffff"/>
<path d="M0 230 Q100 180 200 220 T400 210 L400 400 L0 400Z" fill="#5aa86a"/>
<path d="M0 280 Q120 240 220 280 T400 270 L400 400 L0 400Z" fill="#3f8f57"/>
<path d="M150 400 C170 340 230 320 210 270 C200 245 240 235 260 225 L280 228 C255 240 222 250 232 275 C250 320 200 350 210 400Z" fill="#7cc7e0"/>
${pine(40, 270, 1.2)}${pine(80, 285, 1.4)}${pine(120, 262, 1)}${pine(320, 265, 1.3)}${pine(360, 280, 1.5)}${pine(290, 290, 1.1, '#246b45')}
${pine(60, 330, 1.6, '#1d5c3c')}${pine(350, 340, 1.7, '#1d5c3c')}
${bird(120, 80)}${bird(150, 95)}`);

const KAGHAN = svg(`
<defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#eef7fa"/></linearGradient></defs>
<rect width="400" height="400" fill="url(#k)"/>
<path d="M0 210 L60 120 L110 170 L170 70 L230 160 L290 90 L350 150 L400 120 L400 230 L0 230Z" fill="#6f8aa0"/>
<path d="M170 70 L196 108 L182 116 L168 104 L150 112 Z M290 90 L310 118 L296 124 L284 112 Z M60 120 L76 142 L62 146 L50 136 Z" fill="#fff"/>
<path d="M0 225 L400 225 L400 300 L0 300Z" fill="#5fb3c9"/>
<path d="M0 225 L60 290 L110 245 L170 300 L230 250 L290 290 L350 260 L400 280 L400 225Z" fill="#8ab3c4" opacity="0.6"/>
<path d="M0 290 Q200 270 400 292 L400 400 L0 400Z" fill="#6bb36e"/>
<path d="M0 330 Q200 300 400 335 L400 400 L0 400Z" fill="#4c9a5c"/>
${pine(30, 300, 1.2)}${pine(370, 305, 1.3)}${pine(60, 350, 1.6, '#1d5c3c')}${pine(340, 360, 1.7, '#1d5c3c')}
${flower(150, 360, '#f2a7c3')}${flower(180, 372, '#f7e08a')}${flower(220, 365, '#c7a7f2')}${flower(250, 375, '#f2a7c3')}
${bird(240, 60)}${bird(262, 72)}`);

const KOHAT = svg(`
<defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d2a8"/><stop offset="1" stop-color="#fbeedd"/></linearGradient></defs>
<rect width="400" height="400" fill="url(#h)"/>
<circle cx="90" cy="110" r="34" fill="#ffe6a8"/>
<path d="M0 220 Q60 150 130 190 Q190 130 260 180 Q330 140 400 190 L400 280 L0 280Z" fill="#c8996a"/>
<path d="M0 250 Q90 200 180 240 Q280 200 400 245 L400 320 L0 320Z" fill="#b3824f"/>
<path d="M0 300 Q120 270 230 300 Q320 280 400 300 L400 400 L0 400Z" fill="#9db068"/>
<path d="M0 350 Q200 320 400 352 L400 400 L0 400Z" fill="#7f9a52"/>
${roundTree(70, 315, 1.1, '#6f8f45')}${roundTree(330, 318, 1.2, '#6f8f45')}${roundTree(260, 345, 0.9, '#5d7d3a')}
<path d="M140 400 C160 360 210 350 230 320" stroke="#d9c39a" stroke-width="12" fill="none" stroke-linecap="round"/>
${bird(220, 90)}${bird(245, 100)}${bird(300, 80)}`);

const FIELDS = svg(`
<rect width="400" height="400" fill="#dff1f7"/>
<circle cx="300" cy="80" r="28" fill="#fff4c7"/>
<path d="M0 170 Q100 130 200 160 T400 150 L400 220 L0 220Z" fill="#8cc28a"/>
<path d="M0 200 L400 190 L400 260 L0 270Z" fill="#e8cf5e"/>
<path d="M0 270 L400 260 L400 320 L0 335Z" fill="#7dbf5f"/>
<path d="M0 335 L400 320 L400 400 L0 400Z" fill="#e9d36d"/>
${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 36} 338 L${i * 36 + 20} 400" stroke="#d4b84a" stroke-width="3"/>`).join('')}
${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 44} 272 L${i * 44 + 14} 330" stroke="#5fa447" stroke-width="3"/>`).join('')}
${roundTree(40, 190, 0.9)}${roundTree(360, 178, 1)}${roundTree(200, 185, 0.7)}
<rect x="250" y="150" width="34" height="26" fill="#d7b08a"/><path d="M246 152 L267 136 L288 152Z" fill="#a45f3d"/><rect x="262" y="162" width="9" height="14" fill="#7a4a2e"/>
${bird(120, 70)}${bird(140, 82)}`);

const GARDEN = svg(`
<rect width="400" height="400" fill="#e7f4ee"/>
<path d="M0 150 Q200 120 400 150 L400 400 L0 400Z" fill="#9fd19c"/>
<path d="M170 400 C185 320 215 250 200 160 L215 160 C232 250 205 320 230 400Z" fill="#e8dcc2"/>
${roundTree(70, 170, 1.4, '#4f9a5d')}${roundTree(330, 165, 1.5, '#4f9a5d')}
<circle cx="58" cy="150" r="4" fill="#e85d5d"/><circle cx="80" cy="158" r="4" fill="#e85d5d"/><circle cx="340" cy="146" r="4" fill="#f29e4c"/><circle cx="318" cy="156" r="4" fill="#f29e4c"/>
${[[40, 250, '#f2a7c3'], [70, 270, '#f7e08a'], [100, 245, '#c7a7f2'], [130, 285, '#f28b82'], [60, 320, '#f7e08a'], [110, 340, '#f2a7c3'], [140, 370, '#c7a7f2'],
   [270, 250, '#f7e08a'], [300, 275, '#f2a7c3'], [330, 245, '#f28b82'], [360, 290, '#c7a7f2'], [280, 330, '#f2a7c3'], [320, 355, '#f7e08a'], [360, 375, '#f28b82']]
  .map(([x, y, c]) => flower(x as number, y as number, c as string)).join('')}
<ellipse cx="320" cy="215" rx="40" ry="14" fill="#8fd0e3"/>
${bird(160, 70)}${bird(185, 60)}`);

export const LANDSCAPES: { id: string; name: L; svg: string }[] = [
  { id: 'swat', name: { ps: 'د سوات دره', ur: 'وادیٔ سوات', en: 'Swat Valley' }, svg: SWAT },
  { id: 'kaghan', name: { ps: 'د کاغان جهيل', ur: 'کاغان کی جھیل', en: 'Kaghan lake' }, svg: KAGHAN },
  { id: 'kohat', name: { ps: 'د کوهاټ غونډۍ', ur: 'کوہاٹ کی پہاڑیاں', en: 'Kohat hills' }, svg: KOHAT },
  { id: 'fields', name: { ps: 'شنې پټي', ur: 'سرسبز کھیت', en: 'Green fields' }, svg: FIELDS },
  { id: 'garden', name: { ps: 'باغ', ur: 'باغ', en: 'Garden' }, svg: GARDEN },
];

export function svgUrl(s: string) {
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}")`;
}
