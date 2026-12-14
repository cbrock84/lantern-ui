// Week 11 card and scene art ("Find the Auto-pilot Bug"). Logbook and
// listing scenes are shared from art-w10.mjs.
//
// Same conventions as blocks.mjs: inline SVG authored here, rasterized to a
// content-hash PNG by build.mjs, never inline in the JSON. The story is never
// scary: test flights are over safe, open ground, and the drop is a gentle,
// friendly curve.

import { cardFrame, PALETTE } from '../code-crew-lib/icons.mjs';
import { esc, fitMono } from './art-w10.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const BLUE = '#457B9D';
const GOOD = '#2D9B5B';
const BAD = '#E63946';

// The friendly test ship (same shape as blocks.mjs flightScene).
function ship(x, y, scale = 1) {
  return `<g transform='translate(${x} ${y}) scale(${scale})'>` +
    `<path d='M-26 0 Q -20 -16, 6 -16 L 22 -16 Q 34 -16, 34 -4 Q 34 8, 20 8 L -18 8 Q -26 8, -26 0 Z' fill='#FFFFFF' stroke='${INK}' stroke-width='4' stroke-linejoin='round'/>` +
    `<circle cx='14' cy='-5' r='6' fill='#A8DADC' stroke='${INK}' stroke-width='3'/>` +
    `<path d='M-8 8 L -2 20 L 8 8 Z' fill='#F4A259' stroke='${INK}' stroke-width='3' stroke-linejoin='round'/>` +
    `</g>`;
}

// NUM_CARD(5): a plain big number (a count, not something Nova says).
export const NUM_CARD = (n) => cardFrame(PALETTE.CREAM,
  `<circle cx='100' cy='100' r='62' fill='#FFFFFF' stroke='${INK}' stroke-width='5'/>` +
  `<text x='100' y='128' text-anchor='middle' font-size='80' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(n)}</text>`);

// TRUE / FALSE cards for "is the check true?" rounds.
export const TRUE_CARD = cardFrame('#E6F7EC',
  `<polyline points='62,84 88,112 138,50' fill='none' stroke='${GOOD}' stroke-width='14' stroke-linecap='round' stroke-linejoin='round'/>` +
  `<text x='100' y='160' text-anchor='middle' font-size='36' font-weight='700' font-family="${MONO}" fill='${INK}'>true</text>`);
export const FALSE_CARD = cardFrame('#FDE7E9',
  `<g stroke='${BAD}' stroke-width='14' stroke-linecap='round'><line x1='72' y1='48' x2='128' y2='104'/><line x1='128' y1='48' x2='72' y2='104'/></g>` +
  `<text x='100' y='160' text-anchor='middle' font-size='36' font-weight='700' font-family="${MONO}" fill='${INK}'>false</text>`);

// The ship keeps flying level / the ship lowers by 2.
export const LEVEL_CARD = cardFrame(PALETTE.SKY,
  ship(84, 100, 1.4) +
  `<g stroke='${BLUE}' stroke-width='9' stroke-linecap='round' stroke-linejoin='round' fill='none'><line x1='132' y1='98' x2='172' y2='98'/><polyline points='158,84 174,98 158,112'/></g>`);
export const LOWER_CARD = cardFrame(PALETTE.SKY,
  ship(84, 76, 1.4) +
  `<g stroke='${BLUE}' stroke-width='9' stroke-linecap='round' stroke-linejoin='round' fill='none'><line x1='150' y1='56' x2='150' y2='150'/><polyline points='134,134 150,152 166,134'/></g>`);

// The auto-pilot test flight over safe, open ground: five numbered spots, a
// height ruler, level at height 3 for spots 1 to 4, then a gentle drop to
// height 1 at spot 5 (ringed), then a soft landing.
export function autopilotFlightScene({ label = 'The test ship flies level at height 3 for spots 1 to 4, then drops to height 1 at spot 5' } = {}) {
  const groundY = 236, unit = 40;
  const yAt = (h) => groundY - h * unit;
  const xs = [100, 170, 240, 310, 380];
  const ruler = [1, 2, 3, 4].map((h) =>
    `<line x1='44' y1='${yAt(h)}' x2='56' y2='${yAt(h)}' stroke='${INK}' stroke-width='3'/>` +
    `<text x='36' y='${yAt(h) + 7}' text-anchor='end' font-size='20' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${h}</text>`).join('');
  const spots = xs.map((x, i) =>
    `<circle cx='${x}' cy='${groundY + 14}' r='12' fill='#FFFFFF' stroke='${INK}' stroke-width='3'/>` +
    `<text x='${x}' y='${groundY + 21}' text-anchor='middle' font-size='17' font-weight='700' font-family='${ROUND}' fill='${INK}'>${i + 1}</text>` +
    `<line x1='${x}' y1='${yAt(3) + 22}' x2='${x}' y2='${groundY - 2}' stroke='#FFFFFF' stroke-width='3' stroke-dasharray='4 7' opacity='0.8'/>`).join('');
  const path =
    `M60 ${yAt(3)} L ${xs[3]} ${yAt(3)} Q ${xs[3] + 44} ${yAt(3)}, ${xs[4]} ${yAt(1)} Q ${xs[4] + 30} ${yAt(1)}, ${xs[4] + 56} ${groundY - 10}`;
  return `<svg viewBox='0 0 480 280' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='472' height='272' rx='22' fill='${PALETTE.SKY}' stroke='${INK}' stroke-width='5'/>` +
    `<path d='M4 ${groundY} L 476 ${groundY} L 476 254 Q 476 276, 454 276 L 26 276 Q 4 276, 4 254 Z' fill='#7BC67B' stroke='${INK}' stroke-width='5'/>` +
    `<circle cx='440' cy='48' r='22' fill='#FCBF49' stroke='${INK}' stroke-width='4'/>` +
    `<line x1='50' y1='${yAt(4) - 14}' x2='50' y2='${groundY}' stroke='${INK}' stroke-width='3'/>` + ruler +
    `<text x='50' y='${yAt(4) - 22}' text-anchor='middle' font-size='15' font-weight='700' font-family="${MONO}" fill='${BLUE}'>height</text>` +
    spots +
    `<path d='${path}' fill='none' stroke='${BLUE}' stroke-width='6' stroke-linecap='round' stroke-dasharray='14 12'/>` +
    `<circle cx='${xs[4]}' cy='${yAt(1)}' r='26' fill='none' stroke='#E07A2E' stroke-width='5' stroke-dasharray='8 6'/>` +
    ship(xs[1], yAt(3)) +
    `</svg>`;
}

// Raven's clue board: two paper notes pinned to a board.
export function clueBoardScene({ label = 'Two clue notes: the drop comes when steps reaches 5, and the drop happens inside check height' } = {}) {
  const note = (x, y, rot, title, lines) =>
    `<g transform='translate(${x} ${y}) rotate(${rot})'>` +
    `<rect x='0' y='0' width='190' height='150' rx='10' fill='#FFF6C9' stroke='${INK}' stroke-width='4'/>` +
    `<circle cx='95' cy='12' r='9' fill='${BAD}' stroke='${INK}' stroke-width='3'/>` +
    `<text x='95' y='50' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${esc(title)}</text>` +
    lines.map((l, i) => `<text x='95' y='${86 + i * 30}' text-anchor='middle' font-size='${fitMono(l, 170, 20)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(l)}</text>`).join('') +
    `</g>`;
  return `<svg viewBox='0 0 460 230' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='452' height='222' rx='20' fill='#E9C58F' stroke='${INK}' stroke-width='5'/>` +
    note(26, 44, -3, 'clue 1', ['drop when steps', 'reaches 5']) +
    note(244, 36, 3, 'clue 2', ['drop is inside', 'check height']) +
    `</svg>`;
}

// The three parts of the auto-pilot and how they call each other.
export function jobMapScene({ label = 'The auto-pilot has three parts: the main part does fly step 5 times, and fly step does check height' } = {}) {
  const part = (x, y, title, sub, fill) =>
    `<rect x='${x}' y='${y}' width='168' height='96' rx='16' fill='${fill}' stroke='${INK}' stroke-width='4'/>` +
    `<text x='${x + 84}' y='${y + 42}' text-anchor='middle' font-size='${fitMono(title, 150, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(title)}</text>` +
    `<text x='${x + 84}' y='${y + 74}' text-anchor='middle' font-size='18' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${esc(sub)}</text>`;
  const arrow = (x1, y1, x2, y2, text) =>
    `<g stroke='${BLUE}' stroke-width='7' stroke-linecap='round' stroke-linejoin='round' fill='none'><line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}'/></g>` +
    `<polygon points='${x2},${y2 + 12} ${x2 - 11},${y2 - 6} ${x2 + 11},${y2 - 6}' fill='${BLUE}'/>` +
    `<text x='${x1 + 14}' y='${(y1 + y2) / 2 + 6}' font-size='18' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(text)}</text>`;
  return `<svg viewBox='0 0 300 420' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='292' height='412' rx='20' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    part(66, 18, 'auto-pilot', 'main part', '#FFFFFF') +
    arrow(150, 118, 150, 150, 'do, 5 times') +
    part(66, 162, 'fly step', 'job', '#FFF3D6') +
    arrow(150, 262, 150, 294, 'do') +
    part(66, 306, 'check height', 'job', '#FFE3C2') +
    `</svg>`;
}

// The one-word fix: `if steps over 4` with steps crossed out and height
// written above it.
export function fixWordScene({ label = 'The fix: in the line if steps over 4, the word steps is crossed out and height is written above it' } = {}) {
  return `<svg viewBox='0 0 460 220' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='452' height='212' rx='20' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='4'/>` +
    `<rect x='24' y='110' width='412' height='70' rx='16' fill='#FFF3D6' stroke='${INK}' stroke-width='5'/>` +
    `<text x='44' y='157' font-size='34' font-weight='700' font-family="${MONO}" fill='${INK}'>if</text>` +
    `<text x='110' y='157' font-size='34' font-weight='700' font-family="${MONO}" fill='#8A93A6'>steps</text>` +
    `<line x1='104' y1='130' x2='222' y2='162' stroke='${BAD}' stroke-width='7' stroke-linecap='round'/>` +
    `<text x='240' y='157' font-size='34' font-weight='700' font-family="${MONO}" fill='${INK}'>over 4</text>` +
    `<rect x='90' y='28' width='150' height='56' rx='14' fill='#E6F7EC' stroke='${GOOD}' stroke-width='5'/>` +
    `<text x='165' y='66' text-anchor='middle' font-size='32' font-weight='700' font-family="${MONO}" fill='${INK}'>height</text>` +
    `<g stroke='${GOOD}' stroke-width='6' stroke-linecap='round' stroke-linejoin='round' fill='none'><line x1='165' y1='86' x2='165' y2='112'/><polyline points='155,102 165,113 175,102'/></g>` +
    `</svg>`;
}
