// Week 10 card and scene art ("The Bug-Hunt Method"). Week 11 imports the
// logbook and listing scenes from here too.
//
// Same conventions as blocks.mjs: inline SVG authored here, rasterized to a
// content-hash PNG by build.mjs, never inline in the JSON. The small helpers
// (esc, fitMono, the palette constants) are copied from blocks.mjs because
// they are not exported there.

import { cardFrame, PALETTE } from '../code-crew-lib/icons.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const BLUE = '#457B9D';
const BOX_FILL = '#F4A259';
const GOOD = '#2D9B5B';
const BAD = '#E63946';
const GLOW = '#FCBF49';

export function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll("'", '&apos;')
    .replaceAll('"', '&quot;');
}

export const fitMono = (text, maxPx, cap) => Math.min(cap, Math.round(maxPx / (0.62 * Math.max(1, String(text).length))));

// ---------------------------------------------------------------------------
// Small glyphs (drawn in a 200 x 200 card space)
// ---------------------------------------------------------------------------

// An open logbook: two pages with ruled rows and a pencil.
const LOGBOOK_GLYPH =
  `<path d='M100 58 Q 72 46, 40 52 L 40 150 Q 72 144, 100 156 Z' fill='#FFFFFF' stroke='${INK}' stroke-width='5' stroke-linejoin='round'/>` +
  `<path d='M100 58 Q 128 46, 160 52 L 160 150 Q 128 144, 100 156 Z' fill='#FFFFFF' stroke='${INK}' stroke-width='5' stroke-linejoin='round'/>` +
  `<g stroke='#9AA3B5' stroke-width='4' stroke-linecap='round'>` +
  `<line x1='52' y1='78' x2='88' y2='82'/><line x1='52' y1='100' x2='88' y2='104'/><line x1='52' y1='122' x2='88' y2='126'/>` +
  `<line x1='112' y1='82' x2='148' y2='78'/><line x1='112' y1='104' x2='148' y2='100'/><line x1='112' y1='126' x2='148' y2='122'/>` +
  `</g>` +
  `<g transform='translate(138 118) rotate(40)'><rect x='0' y='-7' width='52' height='14' rx='4' fill='${GLOW}' stroke='${INK}' stroke-width='4'/><polygon points='52,-7 66,0 52,7' fill='#FFF6E5' stroke='${INK}' stroke-width='3' stroke-linejoin='round'/></g>`;

// Four program rows with a red stop bar after row two (run part of it).
const PART_GLYPH =
  [0, 1, 2, 3].map((i) => {
    const y = 40 + i * 32 + (i >= 2 ? 16 : 0);
    const fill = i < 2 ? '#FFFFFF' : '#E4E7EE';
    return `<rect x='44' y='${y}' width='112' height='24' rx='7' fill='${fill}' stroke='${INK}' stroke-width='4'/>` +
      `<line x1='58' y1='${y + 12}' x2='${i < 2 ? 138 : 120}' y2='${y + 12}' stroke='${i < 2 ? INK : '#9AA3B5'}' stroke-width='5' stroke-linecap='round'/>`;
  }).join('') +
  `<rect x='30' y='103' width='140' height='10' rx='5' fill='${BAD}' stroke='${INK}' stroke-width='3'/>`;

// Two little crates side by side with a magnifier over them (check each box).
function miniCrate(x, y, value) {
  return `<g transform='translate(${x} ${y})'>` +
    `<rect x='14' y='0' width='30' height='32' rx='5' fill='#FFFFFF' stroke='${INK}' stroke-width='3'/>` +
    `<text x='29' y='25' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(value)}</text>` +
    `<rect x='0' y='22' width='58' height='40' rx='6' fill='${BOX_FILL}' stroke='${INK}' stroke-width='4'/>` +
    `</g>`;
}
const BOXES_GLYPH =
  miniCrate(32, 78, 2) + miniCrate(110, 78, 5) +
  `<circle cx='138' cy='70' r='26' fill='#E8F5FF' fill-opacity='0.7' stroke='${BLUE}' stroke-width='7'/>` +
  `<line x1='156' y1='88' x2='174' y2='108' stroke='${BLUE}' stroke-width='10' stroke-linecap='round'/>`;

// Program rows with a pointing arrow at the first orange row (first wrong line).
const FIRST_GLYPH =
  [0, 1, 2, 3].map((i) => {
    const y = 40 + i * 32;
    const fill = i === 1 ? '#FFE3C2' : '#FFFFFF';
    const stroke = i === 1 ? '#E07A2E' : INK;
    return `<rect x='64' y='${y}' width='100' height='24' rx='7' fill='${fill}' stroke='${stroke}' stroke-width='${i === 1 ? 5 : 4}'/>` +
      `<line x1='76' y1='${y + 12}' x2='146' y2='${y + 12}' stroke='${INK}' stroke-width='5' stroke-linecap='round'/>`;
  }).join('') +
  `<g stroke='${BLUE}' stroke-width='9' stroke-linecap='round' stroke-linejoin='round' fill='none'><line x1='22' y1='84' x2='52' y2='84'/><polyline points='40,70 54,84 40,98'/></g>`;

const METHOD_GLYPHS = { logbook: LOGBOOK_GLYPH, part: PART_GLYPH, boxes: BOXES_GLYPH, first: FIRST_GLYPH };

// METHOD_CARD('logbook' | 'part' | 'boxes' | 'first'): one step of the
// bug-hunt method, as a picture card (no step number, so ordering rounds do
// not give the order away).
export function METHOD_CARD(kind) {
  const glyph = METHOD_GLYPHS[kind];
  if (!glyph) throw new Error(`unknown method card: ${kind}`);
  return cardFrame(kind === 'first' ? '#FFF3D6' : PALETTE.MINT, glyph);
}

// A friendly round beetle (G1 Week 4's bug card): every found bug is a
// discovery, never a scare.
export const BUG_CARD = cardFrame('#E9F7EF', [
  `<ellipse cx='100' cy='110' rx='42' ry='50' fill='#7BC47F' stroke='${INK}' stroke-width='5'/>`,
  `<line x1='100' y1='60' x2='100' y2='160' stroke='${INK}' stroke-width='4'/>`,
  `<circle cx='86' cy='95' r='7' fill='${INK}'/><circle cx='114' cy='95' r='7' fill='${INK}'/>`,
  `<circle cx='88' cy='128' r='6' fill='${INK}'/><circle cx='112' cy='128' r='6' fill='${INK}'/>`,
  `<g stroke='${INK}' stroke-width='4' stroke-linecap='round'><line x1='84' y1='58' x2='72' y2='42'/><line x1='116' y1='58' x2='128' y2='42'/></g>`,
].join(''));

// RANGE_CARD(from, to, total): a mini program of `total` rows with rows
// from..to (1-based) tinted, for "the bug is in lines 1 to 4" choices.
export function RANGE_CARD(from, to, total) {
  const rowH = Math.min(22, Math.floor(130 / total) - 4);
  const gap = 4;
  const h = total * rowH + (total - 1) * gap;
  const y0 = Math.round(100 - h / 2);
  const rows = Array.from({ length: total }, (_, i) => {
    const n = i + 1;
    const on = n >= from && n <= to;
    const y = y0 + i * (rowH + gap);
    return `<rect x='56' y='${y}' width='104' height='${rowH}' rx='5' fill='${on ? '#FFE3C2' : '#FFFFFF'}' stroke='${on ? '#E07A2E' : '#9AA3B5'}' stroke-width='3'/>` +
      `<text x='42' y='${y + rowH - 5}' text-anchor='middle' font-size='${Math.min(18, rowH)}' font-weight='700' font-family='${ROUND}' fill='${on ? '#C97A1B' : '#9AA3B5'}'>${n}</text>`;
  }).join('');
  return cardFrame('#FFFFFF', rows);
}

// Right / wrong verdict cards for "is the box right?" rounds.
export const RIGHT_CARD = cardFrame('#E6F7EC', `<polyline points='55,105 90,145 150,60' fill='none' stroke='${GOOD}' stroke-width='16' stroke-linecap='round' stroke-linejoin='round'/>`);
export const WRONG_CARD = cardFrame('#FDE7E9', `<g stroke='${BAD}' stroke-width='16' stroke-linecap='round'><line x1='65' y1='65' x2='135' y2='135'/><line x1='135' y1='65' x2='65' y2='135'/></g>`);

// "The bug is later": a check mark over a down arrow.
export const LATER_CARD = cardFrame('#E6F7EC',
  `<polyline points='44,74 70,102 112,46' fill='none' stroke='${GOOD}' stroke-width='12' stroke-linecap='round' stroke-linejoin='round'/>` +
  `<g stroke='${BLUE}' stroke-width='12' stroke-linecap='round' stroke-linejoin='round' fill='none'><line x1='146' y1='70' x2='146' y2='158'/><polyline points='120,132 146,160 172,132'/></g>`);
// "The bug is here": the friendly beetle inside a magnifier ring.
export const HERE_CARD = cardFrame('#FFF3D6',
  `<circle cx='92' cy='92' r='50' fill='#FFFFFF' stroke='${BLUE}' stroke-width='9'/>` +
  `<line x1='128' y1='128' x2='162' y2='162' stroke='${BLUE}' stroke-width='14' stroke-linecap='round'/>` +
  `<ellipse cx='92' cy='96' rx='22' ry='27' fill='#7BC47F' stroke='${INK}' stroke-width='4'/>` +
  `<line x1='92' y1='70' x2='92' y2='123' stroke='${INK}' stroke-width='3'/>` +
  `<circle cx='84' cy='88' r='4' fill='${INK}'/><circle cx='100' cy='88' r='4' fill='${INK}'/>`);

// ---------------------------------------------------------------------------
// Scenes
// ---------------------------------------------------------------------------

// The four steps of the bug-hunt method, numbered, in a 2 x 2 board.
export function methodScene({ label = 'The bug-hunt method: keep a logbook, run part of the program, check each box, find the first wrong line' } = {}) {
  const steps = [
    ['logbook', 'logbook'],
    ['part', 'run part'],
    ['boxes', 'check boxes'],
    ['first', 'first wrong line'],
  ];
  const tiles = steps.map(([kind, caption], i) => {
    const x = 14 + (i % 2) * 232;
    const y = 14 + Math.floor(i / 2) * 176;
    return `<g transform='translate(${x} ${y})'>` +
      `<rect x='0' y='0' width='220' height='164' rx='18' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
      `<circle cx='28' cy='28' r='18' fill='${GLOW}' stroke='${INK}' stroke-width='3'/>` +
      `<text x='28' y='36' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${INK}'>${i + 1}</text>` +
      `<g transform='translate(60 4) scale(0.58)'>${METHOD_GLYPHS[kind]}</g>` +
      `<text x='110' y='150' text-anchor='middle' font-size='${fitMono(caption, 190, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(caption)}</text>` +
      `</g>`;
  }).join('');
  return `<svg viewBox='0 0 480 380' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='472' height='372' rx='22' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    tiles + `</svg>`;
}

// A numbered program listing row (shared by the listing scenes below).
function listingRow(line, i, y, { w, fill = '#FFFFFF', stroke = INK, ink = INK, sw = 4 }) {
  const ox = 16;
  return `<rect x='${ox}' y='${y}' width='${w}' height='44' rx='12' fill='${fill}' stroke='${stroke}' stroke-width='${sw}'/>` +
    `<rect x='${ox + 8}' y='${y + 7}' width='30' height='30' rx='9' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='3'/>` +
    `<text x='${ox + 23}' y='${y + 29}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${i + 1}</text>` +
    `<text x='${ox + 50}' y='${y + 30}' font-size='${fitMono(line, w - 62, 22)}' font-weight='700' font-family="${MONO}" fill='${ink}'>${esc(line)}</text>`;
}

// Run part of the program: rows 1..stopAfter are live, a red stop bar sits
// under row stopAfter, and the rows after it are greyed out.
export function partScene(lines, stopAfter, { label = 'Nova runs part of the program and stops' } = {}) {
  const rowH = 44, gap = 10, w = 320, bar = 22;
  const rows = lines.map((line, i) => {
    const y = 16 + i * (rowH + gap) + (i >= stopAfter ? bar : 0);
    const done = i < stopAfter;
    return listingRow(line, i, y, { w, fill: done ? '#FFFFFF' : '#E4E7EE', stroke: done ? INK : '#9AA3B5', ink: done ? INK : '#8A93A6' });
  }).join('');
  const barY = 16 + stopAfter * (rowH + gap) - gap / 2 + 2;
  const h = 16 * 2 + lines.length * rowH + (lines.length - 1) * gap + bar;
  return `<svg viewBox='0 0 ${w + 32 + 60} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='2' y='2' width='${w + 32 + 56}' height='${h - 4}' rx='18' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='4'/>` +
    rows +
    `<rect x='8' y='${barY}' width='${w + 32}' height='12' rx='6' fill='${BAD}' stroke='${INK}' stroke-width='3'/>` +
    `<polygon points='${w + 48},${barY - 12} ${w + 76},${barY - 12} ${w + 86},${barY + 6} ${w + 76},${barY + 24} ${w + 48},${barY + 24} ${w + 38},${barY + 6}' fill='${BAD}' stroke='${INK}' stroke-width='3' stroke-linejoin='round'/>` +
    `</svg>`;
}

// A listing with one row glowing orange and a magnifier beside it.
export function highlightScene(lines, idx, { label = 'A program with one line circled' } = {}) {
  const rowH = 44, gap = 10, w = 330;
  const rows = lines.map((line, i) => {
    const y = 16 + i * (rowH + gap);
    return i === idx
      ? listingRow(line, i, y, { w, fill: '#FFE3C2', stroke: '#E07A2E', sw: 6 })
      : listingRow(line, i, y, { w });
  }).join('');
  const yy = 16 + idx * (rowH + gap) + rowH / 2;
  const h = 16 * 2 + lines.length * rowH + (lines.length - 1) * gap;
  return `<svg viewBox='0 0 ${w + 100} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='2' y='2' width='${w + 96}' height='${h - 4}' rx='18' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='4'/>` +
    rows +
    `<circle cx='${w + 52}' cy='${yy - 4}' r='20' fill='#E8F5FF' stroke='${BLUE}' stroke-width='6'/>` +
    `<line x1='${w + 66}' y1='${yy + 10}' x2='${w + 82}' y2='${yy + 26}' stroke='${BLUE}' stroke-width='8' stroke-linecap='round'/>` +
    `</svg>`;
}

// Nova's logbook with one column per box: each row is a program line beside
// what every box holds AFTER that line runs. boxes: [{ name, values }], where
// values line up with lines ('' draws an empty cell).
export function traceScene2(lines, boxes, { label = 'A logbook of two memory boxes' } = {}) {
  const rowH = 44, gap = 10, ox = 16, oy = 60, codeW = 300, colW = 84;
  const w = ox + codeW + boxes.length * (colW + 12) + 24;
  const h = oy + lines.length * rowH + (lines.length - 1) * gap + 18;
  const head =
    `<text x='${ox + 52}' y='40' font-size='22' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>line</text>` +
    boxes.map((b, j) => `<text x='${ox + codeW + 18 + j * (colW + 12) + colW / 2}' y='40' text-anchor='middle' font-size='${fitMono(b.name, colW, 22)}' font-weight='700' font-family="${MONO}" fill='${BLUE}'>${esc(b.name)}</text>`).join('');
  const rows = lines.map((line, i) => {
    const y = oy + i * (rowH + gap);
    const cells = boxes.map((b, j) => {
      const x = ox + codeW + 18 + j * (colW + 12);
      const v = b.values[i] ?? '';
      return `<rect x='${x}' y='${y}' width='${colW}' height='${rowH}' rx='12' fill='${BOX_FILL}' stroke='${INK}' stroke-width='4'/>` +
        `<text x='${x + colW / 2}' y='${y + 32}' text-anchor='middle' font-size='28' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(v)}</text>`;
    }).join('');
    return listingRow(line, i, y, { w: codeW }) + cells;
  }).join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='20' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    head + rows + `</svg>`;
}

// A plan-versus-Nova logbook for one box: each row shows what the plan says
// the box should hold and what Nova's box really holds. Rows that match get
// a green check; the FIRST row that does not match is ringed in orange, and
// later mismatches get a quiet grey mark (they are echoes of that one bug).
export function planTraceScene(lines, boxName, plan, actual, { label = 'A logbook comparing the plan with what Nova found' } = {}) {
  const rowH = 44, gap = 10, ox = 16, oy = 60, codeW = 300, colW = 76;
  const w = ox + codeW + 2 * (colW + 12) + 80;
  const h = oy + lines.length * rowH + (lines.length - 1) * gap + 18;
  const firstBad = plan.findIndex((p, i) => String(p) !== String(actual[i]));
  const cx = (j) => ox + codeW + 18 + j * (colW + 12);
  const head =
    `<text x='${ox + 52}' y='40' font-size='22' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>line</text>` +
    `<text x='${cx(0) + colW / 2}' y='40' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>plan</text>` +
    `<text x='${cx(1) + colW / 2}' y='40' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${esc(boxName)}</text>`;
  const rows = lines.map((line, i) => {
    const y = oy + i * (rowH + gap);
    const ok = String(plan[i]) === String(actual[i]);
    const isFirst = i === firstBad;
    const mark = ok
      ? `<polyline points='${cx(2) + 8},${y + 22} ${cx(2) + 20},${y + 34} ${cx(2) + 40},${y + 10}' fill='none' stroke='${GOOD}' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/>`
      : `<g stroke='${isFirst ? BAD : '#9AA3B5'}' stroke-width='7' stroke-linecap='round'><line x1='${cx(2) + 10}' y1='${y + 10}' x2='${cx(2) + 36}' y2='${y + 36}'/><line x1='${cx(2) + 36}' y1='${y + 10}' x2='${cx(2) + 10}' y2='${y + 36}'/></g>`;
    const cell = (j, v) =>
      `<rect x='${cx(j)}' y='${y}' width='${colW}' height='${rowH}' rx='12' fill='${j === 0 ? '#FFFFFF' : BOX_FILL}' stroke='${INK}' stroke-width='4'/>` +
      `<text x='${cx(j) + colW / 2}' y='${y + 32}' text-anchor='middle' font-size='${String(v).length > 2 ? 20 : 28}' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(v)}</text>`;
    const ring = isFirst
      ? `<rect x='${ox - 8}' y='${y - 6}' width='${cx(1) + colW - ox + 16}' height='${rowH + 12}' rx='16' fill='none' stroke='#E07A2E' stroke-width='5' stroke-dasharray='10 7'/>`
      : '';
    return listingRow(line, i, y, { w: codeW }) + cell(0, plan[i]) + cell(1, actual[i]) + mark + ring;
  }).join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='20' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    head + rows + `</svg>`;
}
