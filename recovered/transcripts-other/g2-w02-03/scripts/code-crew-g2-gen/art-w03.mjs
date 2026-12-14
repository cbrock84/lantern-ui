// Code Crew G2 Week 3 art ("Count With a Box"): a test ship stepping across
// safe, open ground while a `steps` memory box counts every step.
//
// Authored as inline SVG and rasterized by build.mjs (via art() markers).
// esc, fitMono and boxGlyph are private copies of the blocks.mjs helpers.

import { PALETTE } from '../code-crew-lib/icons.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const BOX_FILL = '#F4A259';
const BOX_RIM = '#E07A2E';
const BLUE = '#457B9D';

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll("'", '&apos;')
    .replaceAll('"', '&quot;');
}

const fitMono = (text, maxPx, cap) => Math.min(cap, Math.round(maxPx / (0.62 * Math.max(1, String(text).length))));

function boxGlyph(name, value) {
  const paper = value === ''
    ? ''
    : `<rect x='66' y='28' width='68' height='70' rx='10' fill='#FFFFFF' stroke='${INK}' stroke-width='5'/>` +
      `<text x='100' y='80' text-anchor='middle' font-size='${String(value).length > 1 ? 36 : 46}' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(value)}</text>`;
  const tagSize = fitMono(name, 80, 22);
  return (
    `<polygon points='40,92 58,76 142,76 160,92' fill='${BOX_RIM}' stroke='${INK}' stroke-width='5' stroke-linejoin='round'/>` +
    paper +
    `<rect x='40' y='92' width='120' height='80' rx='8' fill='${BOX_FILL}' stroke='${INK}' stroke-width='5'/>` +
    `<rect x='56' y='112' width='88' height='36' rx='9' fill='#FFFFFF' stroke='${INK}' stroke-width='3'/>` +
    `<text x='100' y='${136 + Math.round((tagSize - 22) / 3)}' text-anchor='middle' font-size='${tagSize}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(name)}</text>`
  );
}

// A friendly test ship (same silhouette as the Week 1 flight scene).
const ship = (x, y) =>
  `<g transform='translate(${x} ${y})'>` +
  `<path d='M-26 0 Q -20 -16, 6 -16 L 22 -16 Q 34 -16, 34 -4 Q 34 8, 20 8 L -18 8 Q -26 8, -26 0 Z' fill='#FFFFFF' stroke='${INK}' stroke-width='4' stroke-linejoin='round'/>` +
  `<circle cx='14' cy='-5' r='6' fill='#A8DADC' stroke='${INK}' stroke-width='3'/>` +
  `<path d='M-8 8 L -2 20 L 8 8 Z' fill='#F4A259' stroke='${INK}' stroke-width='3' stroke-linejoin='round'/>` +
  `</g>`;

// The ship has moved right `n` steps over open ground. Each step is a
// numbered marker; the steps box on the right holds n.
export function stepsPathScene(n, { label } = {}) {
  const aria = label ?? `A test ship moves right ${n} steps and the steps box holds ${n}`;
  const x0 = 50, dx = 62;
  const markers = Array.from({ length: n }, (_, i) => {
    const cx = x0 + (i + 1) * dx;
    return `<circle cx='${cx}' cy='190' r='19' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
      `<text x='${cx}' y='198' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${i + 1}</text>`;
  }).join('');
  const start = `<rect x='${x0 - 14}' y='176' width='28' height='28' rx='6' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='4'/>`;
  const trail = n > 0
    ? `<path d='M${x0} 110 L ${x0 + n * dx} 110' fill='none' stroke='${BLUE}' stroke-width='6' stroke-linecap='round' stroke-dasharray='12 10'/>`
    : '';
  return `<svg viewBox='0 0 520 250' class='g2-scene-svg' role='img' aria-label='${esc(aria)}'>` +
    `<rect x='4' y='4' width='512' height='242' rx='22' fill='${PALETTE.SKY}' stroke='${INK}' stroke-width='5'/>` +
    `<path d='M4 166 L 516 166 L 516 224 Q 516 246, 494 246 L 26 246 Q 4 246, 4 224 Z' fill='#7BC67B' stroke='${INK}' stroke-width='5'/>` +
    `<circle cx='60' cy='48' r='22' fill='#FCBF49' stroke='${INK}' stroke-width='4'/>` +
    trail + start + markers +
    ship(x0 + n * dx, 110) +
    `<g transform='translate(360 20) scale(0.72)'>${boxGlyph('steps', n)}</g>` +
    `</svg>`;
}
