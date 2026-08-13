import fs from 'node:fs';
import path from 'node:path';

const output = path.resolve('public/products');
fs.mkdirSync(output, { recursive: true });

const palettes = [
  ['#071f65', '#0b6aa9', '#f6c945'], ['#071b19', '#176b4d', '#ff4e50'],
  ['#bd1821', '#ef4037', '#f6e4b6'], ['#17131f', '#512663', '#ff5aa5'],
  ['#10243f', '#307caa', '#c6edf6'], ['#faf4e8', '#de8b98', '#7b2848'],
  ['#1f2937', '#617285', '#f4f0df'], ['#171717', '#424242', '#d3a21b'],
  ['#153e3a', '#42a589', '#ffdf6e'], ['#21213b', '#5864ae', '#f2d1ff'],
];

const motifs = ['SOCHI', 'WILD', '00', 'ART', 'SPACE', 'WAVE', 'NATURE', 'GOAL', 'MOVE', 'NORTH'];

for (let i = 1; i <= 100; i += 1) {
  const [a, b, c] = palettes[(i - 1) % palettes.length];
  const n = String(i).padStart(3, '0');
  const angle = (i * 29) % 180;
  const motif = motifs[(i - 1) % motifs.length];
  const circles = Array.from({ length: 5 }, (_, j) => {
    const x = 25 + ((i * 37 + j * 41) % 150);
    const y = 45 + ((i * 23 + j * 67) % 300);
    const r = 10 + ((i + j * 7) % 25);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${j % 2 ? c : '#fff'}" opacity="${0.08 + j * 0.045}"/>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="230" height="430" viewBox="0 0 230 430">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${angle} .5 .5)"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-opacity=".25"/></filter></defs>
  <path filter="url(#s)" d="M54 16h122c23 0 39 17 39 39v320c0 22-16 39-39 39H54c-23 0-39-17-39-39V55c0-22 16-39 39-39Z" fill="#10131a"/>
  <path d="M57 24h116c20 0 34 14 34 34v314c0 20-14 34-34 34H57c-20 0-34-14-34-34V58c0-20 14-34 34-34Z" fill="url(#g)"/>
  ${circles}<rect x="37" y="42" width="50" height="25" rx="10" fill="#0d1016"/><circle cx="50" cy="54.5" r="7.5" fill="#233345"/><circle cx="72" cy="54.5" r="7.5" fill="#233345"/>
  <path d="M45 295 185 120M20 330 160 155" stroke="${c}" stroke-width="7" opacity=".55"/>
  <text x="115" y="215" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="${motif.length > 5 ? 24 : 39}" font-weight="900" letter-spacing="2">${motif}</text>
  <text x="115" y="255" text-anchor="middle" fill="${c}" font-family="Arial,sans-serif" font-size="29" font-weight="800">${String(i).padStart(2, '0')}</text>
  <text x="115" y="360" text-anchor="middle" fill="#fff" opacity=".78" font-family="Arial,sans-serif" font-size="12" letter-spacing="4">ISHARLOTKA</text></svg>`;
  fs.writeFileSync(path.join(output, `case-${n}.svg`), svg);
}

console.log('Generated 100 unique case assets in public/products');
