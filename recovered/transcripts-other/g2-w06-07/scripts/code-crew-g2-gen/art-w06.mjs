// Week 6 card and scene art ("This Way or That Way"): the two-path check.
//
// New art lives here (not in the shared blocks.mjs) so parallel week work
// never collides. Same conventions as blocks.mjs: 200x200 framed cards via
// cardFrame, wide scenes as standalone SVGs with an aria-label, single-quoted
// attributes, every authored string escaped. build.mjs rasterizes all of it.
//
// Week 7 reuses codeScene() and MINI() from here (jobs are written with
// indented lines, which both helpers draw).

import { cardFrame, PALETTE } from '../code-crew-lib/icons.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const WARM = '#FFF3D6'; // keyword rows (if / then / otherwise / job / do / repeat)
const BLUE = '#457B9D';
const GREEN = '#2D9B5B';
const RED = '#E63946';
const DIM = '#9AA3B5';

// Escape a string for a single-quoted SVG attribute or text node.
export function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll("'", '&apos;')
    .replaceAll('"', '&quot;');
}

// Mono text that fits a given pixel width (mono glyphs run ~0.62em wide).
export const fitMono = (text, maxPx, cap) => Math.min(cap, Math.round(maxPx / (0.62 * Math.max(1, String(text).length))));

export const isKeywordLine = (l) => /^(repeat|if|then|otherwise|job|do)\b/.test(String(l).trim());
const indentOf = (l) => (/^\s+/.test(l) ? 1 : 0);

// A whole program as one illustration: numbered rows, keyword rows tinted
// warm, indented rows (the lines inside a job) shifted right with an orange
// tab. Options:
//   dim:   indexes of rows to grey out (a path that sleeps this run)
//   jumps: [[from, to], ...] curved arrows on the right edge (a do line
//          jumping up to its job and back)
export function codeScene(lines, { label = 'A short program', dim = [], jumps = [] } = {}) {
  const rowH = 44, gap = 10, ox = 16, oy = 16, indentPx = 34;
  const arrowRoom = jumps.length ? 56 : 0;
  const w = 420 + arrowRoom;
  const codeW = 420 - ox * 2;
  const h = oy * 2 + lines.length * rowH + (lines.length - 1) * gap;
  const dimSet = new Set(dim);
  const rows = lines
    .map((raw, i) => {
      const line = raw.trim();
      const y = oy + i * (rowH + gap);
      const ind = indentOf(raw) * indentPx;
      const x = ox + ind;
      const rw = codeW - ind;
      const bg = isKeywordLine(line) ? WARM : '#FFFFFF';
      const ink = dimSet.has(i) ? DIM : INK;
      const tab = ind
        ? `<rect x='${ox + 6}' y='${y + 6}' width='14' height='${rowH - 12}' rx='6' fill='#F4A259' stroke='${INK}' stroke-width='3'/>`
        : '';
      return tab +
        `<rect x='${x}' y='${y}' width='${rw}' height='${rowH}' rx='12' fill='${bg}' stroke='${ink}' stroke-width='4'${dimSet.has(i) ? " stroke-dasharray='10 7'" : ''}/>` +
        `<rect x='${x + 8}' y='${y + 7}' width='30' height='30' rx='9' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${x + 23}' y='${y + 29}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${i + 1}</text>` +
        `<text x='${x + 50}' y='${y + 30}' font-size='${fitMono(line, rw - 62, 22)}' font-weight='700' font-family="${MONO}" fill='${ink}'>${esc(line)}</text>`;
    })
    .join('');
  const arrows = jumps
    .map(([from, to], k) => {
      const yf = oy + from * (rowH + gap) + rowH / 2;
      const yt = oy + to * (rowH + gap) + rowH / 2;
      const x0 = ox + codeW + 4;
      const bulge = x0 + 30 + k * 10;
      const up = yt < yf;
      const tip = up
        ? `<polyline points='${x0 + 14},${yt - 9} ${x0 + 2},${yt} ${x0 + 14},${yt + 9}' fill='none' stroke='#E07A2E' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/>`
        : `<polyline points='${x0 + 14},${yt - 9} ${x0 + 2},${yt} ${x0 + 14},${yt + 9}' fill='none' stroke='#E07A2E' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/>`;
      return `<path d='M${x0} ${yf} C ${bulge} ${yf}, ${bulge} ${yt}, ${x0 + 4} ${yt}' fill='none' stroke='#E07A2E' stroke-width='5' stroke-linecap='round' stroke-dasharray='${up ? '0' : '10 8'}'/>` + tip;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>${rows}${arrows}</svg>`;
}

// A whole tiny program on ONE card (for rounds where the structure matters
// more than any single line). Indented rows sit inside an orange tab.
export function MINI(lines) {
  const n = lines.length;
  const gap = 6;
  const rowH = Math.min(34, Math.floor((168 - (n - 1) * gap) / n));
  const totalH = n * rowH + (n - 1) * gap;
  const y0 = Math.round(100 - totalH / 2);
  const longest = Math.max(...lines.map((l) => l.trim().length + (indentOf(l) ? 3 : 0)));
  const fontSize = Math.min(17, Math.floor(146 / (0.62 * longest)), Math.floor(rowH * 0.62));
  const rows = lines
    .map((raw, i) => {
      const l = raw.trim();
      const y = y0 + i * (rowH + gap);
      const ind = indentOf(raw) ? 18 : 0;
      const bg = isKeywordLine(l) ? WARM : '#FFFFFF';
      const tab = ind ? `<rect x='24' y='${y + 3}' width='8' height='${rowH - 6}' rx='4' fill='#F4A259'/>` : '';
      return tab +
        `<rect x='${24 + ind}' y='${y}' width='${152 - ind}' height='${rowH}' rx='8' fill='${bg}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${100 + ind / 2}' y='${y + Math.round(rowH / 2 + fontSize * 0.36)}' text-anchor='middle' font-size='${fontSize}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(l)}</text>`;
    })
    .join('');
  return cardFrame(PALETTE.MINT, rows);
}

// True / false (and yes / no) answer cards: a big mark over the word.
export function TF(word) {
  const good = word === 'true' || word === 'yes';
  const mark = good
    ? `<polyline points='62,92 90,122 140,58' fill='none' stroke='${GREEN}' stroke-width='14' stroke-linecap='round' stroke-linejoin='round'/>`
    : `<g stroke='${RED}' stroke-width='14' stroke-linecap='round'><line x1='70' y1='56' x2='130' y2='116'/><line x1='130' y1='56' x2='70' y2='116'/></g>`;
  return cardFrame(good ? '#E6F7EC' : '#FDE7E9',
    mark + `<text x='100' y='162' text-anchor='middle' font-size='34' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(word)}</text>`);
}

// A big friendly number card (how many lines, how many claps).
export const NUM = (n) => cardFrame(PALETTE.CREAM,
  `<text x='100' y='138' text-anchor='middle' font-size='104' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${n}</text>`);

// "Both paths" card: the then and otherwise rows stacked, both lit up
// (the answer that is never right: exactly one path runs).
export function BOTH(thenLine, otherwiseLine) {
  return MINI([thenLine, otherwiseLine]);
}

// The fork: one check at the top, a true path and a false path below it.
// pick = 'then' | 'otherwise' | null lights up the path this run takes and
// dims the other one.
export function forkScene({ check, thenLine, otherwiseLine, pick = null, box = null, label = 'One check with two paths' }) {
  const w = 480, h = 300;
  const on = (side) => pick === null || pick === side;
  const pathCol = (side) => (on(side) ? BLUE : DIM);
  const card = (x, y, text, side) => {
    const ink = on(side) ? INK : DIM;
    return `<rect x='${x}' y='${y}' width='200' height='56' rx='14' fill='${WARM}' stroke='${ink}' stroke-width='4'${on(side) ? '' : " stroke-dasharray='10 7'"}/>` +
      `<text x='${x + 100}' y='${y + 36}' text-anchor='middle' font-size='${fitMono(text, 184, 22)}' font-weight='700' font-family="${MONO}" fill='${ink}'>${esc(text)}</text>`;
  };
  const tag = (x, y, word, side) =>
    `<rect x='${x - 40}' y='${y - 22}' width='80' height='32' rx='16' fill='${side === 'then' ? '#E6F7EC' : '#FDE7E9'}' stroke='${on(side) ? INK : DIM}' stroke-width='3'/>` +
    `<text x='${x}' y='${y + 1}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${on(side) ? INK : DIM}'>${word}</text>`;
  const boxChip = box
    ? `<rect x='16' y='24' width='92' height='60' rx='12' fill='#F4A259' stroke='${INK}' stroke-width='4'/>` +
      `<text x='62' y='48' text-anchor='middle' font-size='${fitMono(box[0], 80, 18)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(box[0])}</text>` +
      `<text x='62' y='76' text-anchor='middle' font-size='26' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(box[1])}</text>`
    : '';
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='22' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    boxChip +
    `<rect x='130' y='24' width='220' height='60' rx='14' fill='${WARM}' stroke='${INK}' stroke-width='4'/>` +
    `<text x='240' y='62' text-anchor='middle' font-size='${fitMono(check, 204, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(check)}</text>` +
    `<path d='M210 84 Q 160 130, 130 196' fill='none' stroke='${pathCol('then')}' stroke-width='8' stroke-linecap='round'${on('then') ? '' : " stroke-dasharray='12 10'"}/>` +
    `<path d='M270 84 Q 320 130, 350 196' fill='none' stroke='${pathCol('otherwise')}' stroke-width='8' stroke-linecap='round'${on('otherwise') ? '' : " stroke-dasharray='12 10'"}/>` +
    tag(150, 140, 'true', 'then') + tag(330, 140, 'false', 'otherwise') +
    card(24, 200, thenLine, 'then') + card(256, 200, otherwiseLine, 'otherwise') +
    `</svg>`;
}

// One box, three checks: each check line beside a true or false mark.
// rows: [[line, bool], ...]
export function checkWordsScene(boxName, value, rows, { label = 'Three checks on one box' } = {}) {
  const w = 480, rowH = 50, gap = 12, oy = 110;
  const h = oy + rows.length * rowH + (rows.length - 1) * gap + 20;
  const body = rows
    .map(([line, ok], i) => {
      const y = oy + i * (rowH + gap);
      const mark = ok
        ? `<polyline points='392,${y + 26} 406,${y + 40} 430,${y + 12}' fill='none' stroke='${GREEN}' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/>`
        : `<g stroke='${RED}' stroke-width='7' stroke-linecap='round'><line x1='396' y1='${y + 12}' x2='424' y2='${y + 40}'/><line x1='424' y1='${y + 12}' x2='396' y2='${y + 40}'/></g>`;
      return `<rect x='24' y='${y}' width='340' height='${rowH}' rx='12' fill='${WARM}' stroke='${INK}' stroke-width='4'/>` +
        `<text x='44' y='${y + 33}' font-size='${fitMono(line, 300, 24)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(line)}</text>` +
        `<rect x='378' y='${y}' width='66' height='${rowH}' rx='12' fill='${ok ? '#E6F7EC' : '#FDE7E9'}' stroke='${INK}' stroke-width='4'/>` + mark;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='22' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    `<rect x='164' y='18' width='152' height='76' rx='14' fill='#F4A259' stroke='${INK}' stroke-width='5'/>` +
    `<text x='240' y='50' text-anchor='middle' font-size='${fitMono(boxName, 130, 24)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(boxName)}</text>` +
    `<text x='240' y='84' text-anchor='middle' font-size='30' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(value)}</text>` +
    body + `</svg>`;
}
