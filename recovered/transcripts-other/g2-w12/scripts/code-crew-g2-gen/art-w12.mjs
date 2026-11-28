// Week 12 card and scene art for Code Crew G2 ("Ship the Fix").
//
// Week-local on purpose: blocks.mjs is shared by every week, so the art this
// week adds (the one-word fix, the level flight, the two-box logbook, the big
// ideas board, the graduation cap) lives here. Like blocks.mjs, everything is
// inline SVG that build.mjs rasterizes to content-hash PNGs; nothing here ever
// lands in the JSON as SVG.
//
// esc() and fitMono() are copied from blocks.mjs (they are not exported
// there). Palette and ink match blocks.mjs so the week reads as one book.

import { cardFrame, PALETTE } from '../code-crew-lib/icons.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const BOX_FILL = '#F4A259';
const GOOD = '#2D9B5B';
const FIX_RED = '#E63946';

// Escape a string for a single-quoted SVG attribute or text node.
function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll("'", '&apos;')
    .replaceAll('"', '&quot;');
}

// Mono text that fits a given pixel width (mono glyphs run ~0.62em wide).
const fitMono = (text, maxPx, cap) => Math.min(cap, Math.round(maxPx / (0.62 * Math.max(1, String(text).length))));

// Split a short phrase into at most two balanced rows.
function twoRows(text) {
  const words = String(text).trim().split(/\s+/);
  if (words.length <= 1 || text.length <= 10) return [words.join(' ')];
  let best = 1, bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length);
    if (diff < bestDiff) { best = i; bestDiff = diff; }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

// TF('true') / TF('false'): a check answer card. True gets a green tick,
// false a calm blue circle-slash (never a scary red cross).
export function TF(word) {
  const isTrue = word === 'true';
  const glyph = isTrue
    ? `<polyline points='62,70 90,100 140,44' fill='none' stroke='${GOOD}' stroke-width='14' stroke-linecap='round' stroke-linejoin='round'/>`
    : `<circle cx='100' cy='72' r='32' fill='none' stroke='#457B9D' stroke-width='11'/><line x1='78' y1='94' x2='122' y2='50' stroke='#457B9D' stroke-width='11' stroke-linecap='round'/>`;
  return cardFrame(isTrue ? '#E6F7EC' : '#E8F5FF',
    glyph +
    `<text x='100' y='158' text-anchor='middle' font-size='40' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(word)}</text>`);
}

// WORD('keep a logbook'): a big-idea or method word on a purple banner.
export function WORD(text) {
  const rows = twoRows(text);
  const longest = Math.max(...rows.map((r) => r.length));
  const size = fitMono('x'.repeat(longest), 150, 28);
  const ys = rows.length === 1 ? [112] : [96, 132];
  return cardFrame('#F1E8FF',
    `<rect x='18' y='${rows.length === 1 ? 76 : 62}' width='164' height='${rows.length === 1 ? 52 : 88}' rx='14' fill='#7B5EA7' stroke='${INK}' stroke-width='5'/>` +
    rows.map((r, i) => `<text x='100' y='${ys[i]}' text-anchor='middle' font-size='${size}' font-weight='700' font-family="${MONO}" fill='#FFFFFF'>${esc(r)}</text>`).join(''));
}

// A graduation cap with a happy tassel (the G1 capstone cap, G2 inked).
export const CAP = cardFrame(PALETTE.CREAM, [
  `<polygon points='100,56 168,88 100,120 32,88' fill='${INK}'/>`,
  `<path d='M68 102 L68 132 Q100 150 132 132 L132 102' fill='#3A3A3A' stroke='${INK}' stroke-width='5'/>`,
  `<line x1='100' y1='88' x2='150' y2='100' stroke='#FCBF49' stroke-width='5' stroke-linecap='round'/>`,
  `<line x1='150' y1='100' x2='150' y2='140' stroke='#FCBF49' stroke-width='5' stroke-linecap='round'/>`,
  `<circle cx='150' cy='146' r='8' fill='#FCBF49' stroke='${INK}' stroke-width='3'/>`,
].join(''));

// The one-word fix: the old check line with `steps` crossed out and `height`
// written in above it. Everything else on the line stays the same.
export function fixScene({ label = 'The check line with the word steps crossed out and height written in' } = {}) {
  return `<svg viewBox='0 0 460 230' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='6' y='6' width='448' height='218' rx='22' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='5'/>` +
    // the new word, floating in above the old one
    `<rect x='118' y='26' width='150' height='54' rx='14' fill='#E6F7EC' stroke='${GOOD}' stroke-width='5'/>` +
    `<text x='193' y='64' text-anchor='middle' font-size='30' font-weight='700' font-family="${MONO}" fill='${INK}'>height</text>` +
    `<g stroke='${GOOD}' stroke-width='6' stroke-linecap='round' stroke-linejoin='round' fill='none'><polyline points='193,84 193,104'/><polyline points='183,96 193,106 203,96'/></g>` +
    // the program line itself
    `<rect x='26' y='118' width='408' height='70' rx='16' fill='#FFFFFF' stroke='${INK}' stroke-width='5'/>` +
    `<text x='44' y='164' font-size='32' font-weight='700' font-family="${MONO}" fill='${INK}'>if</text>` +
    `<text x='193' y='164' text-anchor='middle' font-size='32' font-weight='700' font-family="${MONO}" fill='#9AA3B5'>steps</text>` +
    `<line x1='140' y1='168' x2='246' y2='138' stroke='${FIX_RED}' stroke-width='6' stroke-linecap='round'/>` +
    `<text x='268' y='164' font-size='32' font-weight='700' font-family="${MONO}" fill='${INK}'>over 4</text>` +
    `</svg>`;
}

// A test ship's flight path after the fix: level all the way across, with a
// green tick where the old drop used to be. Calm and friendly by design.
export function levelFlightScene({ label = 'A test ship flying level all the way, with no drop' } = {}) {
  const ship = (x, y) =>
    `<g transform='translate(${x} ${y})'>` +
    `<path d='M-26 0 Q -20 -16, 6 -16 L 22 -16 Q 34 -16, 34 -4 Q 34 8, 20 8 L -18 8 Q -26 8, -26 0 Z' fill='#FFFFFF' stroke='${INK}' stroke-width='4' stroke-linejoin='round'/>` +
    `<circle cx='14' cy='-5' r='6' fill='#A8DADC' stroke='${INK}' stroke-width='3'/>` +
    `<path d='M-8 8 L -2 20 L 8 8 Z' fill='#F4A259' stroke='${INK}' stroke-width='3' stroke-linejoin='round'/>` +
    `</g>`;
  return `<svg viewBox='0 0 480 260' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='472' height='252' rx='22' fill='${PALETTE.SKY}' stroke='${INK}' stroke-width='5'/>` +
    `<path d='M4 214 L 476 214 L 476 234 Q 476 256, 454 256 L 26 256 Q 4 256, 4 234 Z' fill='#7BC67B' stroke='${INK}' stroke-width='5'/>` +
    `<circle cx='64' cy='50' r='24' fill='#FCBF49' stroke='${INK}' stroke-width='4'/>` +
    `<path d='M40 92 L 400 92' fill='none' stroke='#457B9D' stroke-width='6' stroke-linecap='round' stroke-dasharray='14 12'/>` +
    `<circle cx='247' cy='132' r='24' fill='#E6F7EC' stroke='${GOOD}' stroke-width='5'/>` +
    `<polyline points='235,132 244,142 260,122' fill='none' stroke='${GOOD}' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/>` +
    ship(420, 92) +
    `</svg>`;
}

// Nova's two-box logbook: each program line beside what the steps box and the
// height box hold AFTER that line runs. `rows` lines up with `lines`; each row
// is [steps, height] and '' shows an empty cell.
export function logbookScene(lines, rows, { boxes = ['steps', 'height'], label = 'A logbook of two memory boxes' } = {}) {
  const rowH = 44, gap = 10, ox = 16, oy = 60;
  const codeW = 300, cellW = 84, w = ox + codeW + 2 * (cellW + 16) + 18;
  const h = oy + lines.length * rowH + (lines.length - 1) * gap + 18;
  const cellX = (j) => ox + codeW + 16 + j * (cellW + 16);
  const head =
    `<text x='${ox + 52}' y='40' font-size='22' font-weight='700' font-family='${ROUND}' fill='#457B9D'>line</text>` +
    boxes.map((b, j) => `<text x='${cellX(j) + cellW / 2}' y='40' text-anchor='middle' font-size='${fitMono(b, cellW + 8, 22)}' font-weight='700' font-family="${MONO}" fill='#457B9D'>${esc(b)}</text>`).join('');
  const body = lines
    .map((line, i) => {
      const y = oy + i * (rowH + gap);
      const vals = rows[i] ?? [];
      return `<rect x='${ox}' y='${y}' width='${codeW}' height='${rowH}' rx='12' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
        `<rect x='${ox + 8}' y='${y + 7}' width='30' height='30' rx='9' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${ox + 23}' y='${y + 29}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='#457B9D'>${i + 1}</text>` +
        `<text x='${ox + 50}' y='${y + 30}' font-size='${fitMono(line, codeW - 62, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(line)}</text>` +
        boxes.map((_, j) =>
          `<rect x='${cellX(j)}' y='${y}' width='${cellW}' height='${rowH}' rx='12' fill='${BOX_FILL}' stroke='${INK}' stroke-width='4'/>` +
          `<text x='${cellX(j) + cellW / 2}' y='${y + 32}' text-anchor='middle' font-size='28' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(vals[j] ?? '')}</text>`).join('');
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='20' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    head + body + `</svg>`;
}

// The big ideas board: one friendly chip per idea from the whole course, in
// two columns, each with a small number badge.
export function ideasScene(ideas, { label = 'A board of the big coding ideas from the course' } = {}) {
  const colW = 214, rowH = 52, gap = 12, ox = 18, oy = 20;
  const perCol = Math.ceil(ideas.length / 2);
  const w = ox * 2 + colW * 2 + 16;
  const h = oy * 2 + perCol * rowH + (perCol - 1) * gap;
  const chips = ideas
    .map((idea, i) => {
      const col = i < perCol ? 0 : 1;
      const row = col === 0 ? i : i - perCol;
      const x = ox + col * (colW + 16), y = oy + row * (rowH + gap);
      return `<rect x='${x}' y='${y}' width='${colW}' height='${rowH}' rx='14' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
        `<circle cx='${x + 26}' cy='${y + rowH / 2}' r='16' fill='#FCBF49' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${x + 26}' y='${y + rowH / 2 + 7}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${INK}'>${i + 1}</text>` +
        `<text x='${x + 52}' y='${y + rowH / 2 + 7}' font-size='${fitMono(idea, colW - 64, 20)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(idea)}</text>`;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='20' fill='#F1E8FF' stroke='${INK}' stroke-width='4'/>` +
    chips + `</svg>`;
}

// Graduation scene: the cap, a banner reading Crew Pilot, and confetti.
export function graduationScene({ label = 'A graduation cap under a Crew Pilot banner with confetti' } = {}) {
  return `<svg viewBox='0 0 460 240' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='6' y='6' width='448' height='228' rx='22' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='5'/>` +
    `<rect x='90' y='26' width='280' height='58' rx='16' fill='#7B5EA7' stroke='${INK}' stroke-width='5'/>` +
    `<text x='230' y='66' text-anchor='middle' font-size='32' font-weight='700' font-family='${ROUND}' fill='#FFFFFF'>Crew Pilot</text>` +
    `<polygon points='230,108 318,146 230,184 142,146' fill='${INK}'/>` +
    `<path d='M186 164 L186 196 Q230 218 274 196 L274 164' fill='#3A3A3A' stroke='${INK}' stroke-width='5'/>` +
    `<line x1='230' y1='146' x2='296' y2='160' stroke='#FCBF49' stroke-width='5' stroke-linecap='round'/>` +
    `<line x1='296' y1='160' x2='296' y2='200' stroke='#FCBF49' stroke-width='5' stroke-linecap='round'/>` +
    `<circle cx='296' cy='206' r='8' fill='#FCBF49' stroke='${INK}' stroke-width='3'/>` +
    `<rect x='52' y='118' width='14' height='14' rx='3' fill='#FCBF49' transform='rotate(20 59 125)'/>` +
    `<rect x='396' y='120' width='14' height='14' rx='3' fill='#457B9D' transform='rotate(-15 403 127)'/>` +
    `<rect x='80' y='182' width='14' height='14' rx='3' fill='${GOOD}' transform='rotate(35 87 189)'/>` +
    `<circle cx='370' cy='190' r='8' fill='${FIX_RED}'/>` +
    `<circle cx='46' cy='60' r='7' fill='#7B5EA7'/>` +
    `<circle cx='414' cy='62' r='7' fill='#FCBF49'/>` +
    `</svg>`;
}
