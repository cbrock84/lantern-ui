// Code Crew G2 Week 2 art ("Two Boxes, One Ship"): scenes for copying one
// memory box into another, lowering a box, and the two-column logbook.
//
// Authored as inline SVG and rasterized by build.mjs (via art() markers),
// exactly like blocks.mjs. The small helpers below (esc, fitMono, boxGlyph)
// are private copies of the ones in blocks.mjs, so this file never edits
// the shared assembler layer.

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

// Same memory-box crate as blocks.mjs (200-wide coordinate space).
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

// Copy one box into another (`set speed to height`): the FROM box keeps its
// number, a blue arrow carries a copy of the same number into the TO box.
export function copyScene(fromName, toName, value, { label = 'A number is copied from one box into another' } = {}) {
  return `<svg viewBox='0 0 480 230' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='6' y='6' width='468' height='218' rx='22' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='5'/>` +
    `<g transform='translate(6 30)'>${boxGlyph(fromName, value)}</g>` +
    `<g transform='translate(274 30)'>${boxGlyph(toName, value)}</g>` +
    // copy arrow arcing from the left paper to the right paper
    `<g stroke='${BLUE}' stroke-width='9' stroke-linecap='round' stroke-linejoin='round' fill='none'>` +
    `<path d='M150 70 Q 240 10, 330 62'/><polyline points='312,46 334,64 310,78'/></g>` +
    `<rect x='200' y='26' width='80' height='34' rx='10' fill='#FFFFFF' stroke='${INK}' stroke-width='3'/>` +
    `<text x='240' y='50' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>copy</text>` +
    `</svg>`;
}

// Lower a box (`lower height by 2`): the old number floats out, a down arrow
// with the amount, and the box now holding the smaller number.
export function lowerScene(name, oldValue, amount, newValue, { label = 'A box is lowered and now holds a smaller number' } = {}) {
  return `<svg viewBox='0 0 420 220' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='6' y='6' width='408' height='208' rx='22' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='5'/>` +
    `<g transform='translate(34 34)'>` +
    `<rect x='0' y='0' width='64' height='66' rx='10' fill='#FFFFFF' stroke='${INK}' stroke-width='5'/>` +
    `<text x='32' y='49' text-anchor='middle' font-size='42' font-weight='700' font-family='${ROUND}' fill='#9AA3B5'>${esc(oldValue)}</text>` +
    `</g>` +
    `<g stroke='${BLUE}' stroke-width='10' stroke-linecap='round' stroke-linejoin='round' fill='none'>` +
    `<polyline points='66,112 66,176'/><polyline points='44,152 66,180 88,152'/></g>` +
    `<rect x='100' y='128' width='82' height='40' rx='12' fill='#FFFFFF' stroke='${INK}' stroke-width='3'/>` +
    `<text x='141' y='156' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>by ${esc(amount)}</text>` +
    `<g transform='translate(196 14)'>${boxGlyph(name, newValue)}</g>` +
    `</svg>`;
}

// Nova's two-column logbook: each program line beside what BOTH boxes hold
// after that line runs. '' shows an empty cell (the box has no number yet).
export function twoTraceScene(lines, [nameA, nameB], valuesA, valuesB, { label = 'A logbook of two memory boxes' } = {}) {
  const rowH = 44, gap = 10, ox = 16, oy = 60;
  const codeW = 290, colW = 72, colGap = 18;
  const xA = ox + codeW + 24, xB = xA + colW + colGap;
  const w = xB + colW + 20;
  const h = oy + lines.length * rowH + (lines.length - 1) * gap + 18;
  const head =
    `<text x='${ox + 52}' y='40' font-size='22' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>line</text>` +
    `<text x='${xA + colW / 2}' y='40' text-anchor='middle' font-size='${fitMono(nameA, colW + 10, 20)}' font-weight='700' font-family="${MONO}" fill='${BLUE}'>${esc(nameA)}</text>` +
    `<text x='${xB + colW / 2}' y='40' text-anchor='middle' font-size='${fitMono(nameB, colW + 10, 20)}' font-weight='700' font-family="${MONO}" fill='${BLUE}'>${esc(nameB)}</text>`;
  const cell = (x, y, v) =>
    `<rect x='${x}' y='${y}' width='${colW}' height='${rowH}' rx='12' fill='${v === '' ? '#FFFFFF' : BOX_FILL}' stroke='${INK}' stroke-width='4'/>` +
    `<text x='${x + colW / 2}' y='${y + 32}' text-anchor='middle' font-size='28' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(v)}</text>`;
  const rows = lines
    .map((line, i) => {
      const y = oy + i * (rowH + gap);
      return `<rect x='${ox}' y='${y}' width='${codeW}' height='${rowH}' rx='12' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
        `<rect x='${ox + 8}' y='${y + 7}' width='30' height='30' rx='9' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${ox + 23}' y='${y + 29}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${i + 1}</text>` +
        `<text x='${ox + 50}' y='${y + 30}' font-size='${fitMono(line, codeW - 62, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(line)}</text>` +
        cell(xA, y, valuesA[i] ?? '') +
        cell(xB, y, valuesB[i] ?? '');
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='20' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    head + rows + `</svg>`;
}
