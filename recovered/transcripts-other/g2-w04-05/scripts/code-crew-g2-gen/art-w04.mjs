// Week 4 card and scene art ("Loop Logbooks"): loops written with pushed-in
// (indented) lines, and lap-by-lap logbooks with one column per box.
//
// Loop convention used from Week 4 on: the lines a repeat runs are PUSHED IN
// (two leading spaces in a program line, e.g. '  change steps by 1'). A line
// that is not pushed in runs once, after the loop. Code blocks render in a
// <pre>, so the indent shows as written; card art draws pushed-in lines
// shifted right beside a gold bar (the colour of the repeat keyword card).
//
// Art is inline SVG wrapped in art() markers by the week files; build.mjs
// rasterizes it to content-hash PNGs. Helpers below are local copies of the
// non-exported ones in blocks.mjs / the G1 blocks (esc, lineRows, fitMono).

import { cardFrame, PALETTE } from '../code-crew-lib/icons.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const BLUE = '#457B9D';
const GOLD = '#FCBF49';
const GOLD_TINT = '#FFF3D6';
const GOLD_INK = '#C97A1B';
const BOX_FILL = '#F4A259';
const RING = '#E07A2E';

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

// A pushed-in line (inside a loop) starts with whitespace.
export const isPushedIn = (l) => /^\s/.test(l);
// Structure words get the warm keyword tint (as the G1 KEYWORD card).
export const isKeywordLine = (l) => /^(repeat|if|then)\b/.test(String(l).trim());

// Split up to 4 words into 1-2 balanced rows so the card text stays big.
function lineRows(text) {
  const words = String(text).trim().split(/\s+/);
  if (words.length <= 1 || text.length <= 9) return [words.join(' ')];
  let best = 1, bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ').length;
    const b = words.slice(i).join(' ').length;
    const diff = Math.abs(a - b);
    if (diff < bestDiff) { best = i; bestDiff = diff; }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

// LOOPLINE('change steps by 1', 3): a program line that sits INSIDE a loop.
// Same card as LINE / KEYWORD, but the text is shifted right beside a gold
// bar, so the kid can see the line is pushed in under the repeat.
export function LOOPLINE(text, num) {
  const t = String(text).trim();
  const keyword = isKeywordLine(t);
  const bg = keyword ? GOLD_TINT : '#FFFFFF';
  const rows = lineRows(t);
  const longest = Math.max(...rows.map((r) => r.length));
  const fontSize = Math.min(28, Math.round(128 / (0.62 * longest)));
  const ys = rows.length === 1 ? [124] : [106, 146];
  const chip = Number.isInteger(num)
    ? `<rect x='24' y='24' width='34' height='34' rx='10' fill='${keyword ? GOLD : PALETTE.MINT}' stroke='${INK}' stroke-width='3'/><text x='41' y='48' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${keyword ? GOLD_INK : BLUE}'>${num}</text>`
    : '';
  const bar = `<rect x='28' y='70' width='14' height='100' rx='7' fill='${GOLD}' stroke='${INK}' stroke-width='3'/>` +
    `<g stroke='${GOLD_INK}' stroke-width='5' stroke-linecap='round' stroke-linejoin='round' fill='none'><polyline points='50,78 60,88 50,98'/></g>`;
  const textEls = rows
    .map((r, i) => `<text x='120' y='${ys[i]}' text-anchor='middle' font-size='${fontSize}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(r)}</text>`)
    .join('');
  return cardFrame(bg, chip + bar + textEls);
}

// LAPS(3): "the loop runs 3 laps": a round loop arrow around a big number.
export function LAPS(n) {
  return cardFrame(PALETTE.MINT,
    `<path d='M100 40 A 60 60 0 1 1 46 74' fill='none' stroke='${BLUE}' stroke-width='12' stroke-linecap='round'/>` +
    `<polyline points='30,58 46,78 68,66' fill='none' stroke='${BLUE}' stroke-width='12' stroke-linecap='round' stroke-linejoin='round'/>` +
    `<text x='100' y='124' text-anchor='middle' font-size='60' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(n)}</text>`);
}

// A whole program as one illustration, with pushed-in loop lines drawn
// indented beside a gold bar. Keyword lines (repeat / if / then) get the warm
// tint. Line numbers count every line, pushed in or not.
export function loopScene(lines, { label = 'A short program with a loop' } = {}) {
  const rowH = 44, gap = 12, ox = 16, oy = 16, indent = 40;
  const w = 400, h = oy * 2 + lines.length * rowH + (lines.length - 1) * gap;
  const rows = lines
    .map((raw, i) => {
      const line = String(raw).trim();
      const pushed = isPushedIn(raw);
      const y = oy + i * (rowH + gap);
      const x0 = ox + (pushed ? indent : 0);
      const rowW = w - ox - x0;
      const bg = isKeywordLine(line) ? GOLD_TINT : '#FFFFFF';
      const size = fitMono(line, rowW - 62, 24);
      const bar = pushed
        ? `<rect x='${ox + 10}' y='${y - gap / 2 - 2}' width='14' height='${rowH + gap + 4}' fill='${GOLD}' stroke='${INK}' stroke-width='3'/>`
        : '';
      return bar +
        `<rect x='${x0}' y='${y}' width='${rowW}' height='${rowH}' rx='12' fill='${bg}' stroke='${INK}' stroke-width='4'/>` +
        `<rect x='${x0 + 8}' y='${y + 7}' width='30' height='30' rx='9' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${x0 + 23}' y='${y + 29}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${i + 1}</text>` +
        `<text x='${x0 + 50}' y='${y + 30}' font-size='${size}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(line)}</text>`;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='2' y='2' width='${w - 4}' height='${h - 4}' rx='18' fill='${PALETTE.CREAM}'/>` +
    rows + `</svg>`;
}

// Nova's lap logbook hologram: a header row, then one row per lap. The first
// column names the row (start, lap 1, ...); every other column is a box (or a
// check answer) and its cells are drawn as number papers. `highlight` rings
// one row (the clue row) with a dashed orange loop.
export function lapLogScene({ headers, rows, highlight = -1, label = 'A lap logbook' }) {
  const rowH = 44, gap = 10, ox = 16, oy = 60;
  const firstW = 120, cellW = 96, cellGap = 16;
  const w = ox * 2 + firstW + (headers.length - 1) * (cellW + cellGap) + 8;
  const h = oy + rows.length * rowH + (rows.length - 1) * gap + 22;
  const colX = (c) => (c === 0 ? ox : ox + firstW + cellGap + (c - 1) * (cellW + cellGap));
  const head = headers
    .map((t, c) => {
      const cx = c === 0 ? ox + firstW / 2 : colX(c) + cellW / 2;
      return `<text x='${cx}' y='40' text-anchor='middle' font-size='${fitMono(t, (c === 0 ? firstW : cellW) + 8, 22)}' font-weight='700' font-family="${MONO}" fill='${BLUE}'>${esc(t)}</text>`;
    })
    .join('');
  const cellFill = (v) => (v === 'true' ? '#CDEFD8' : v === 'false' ? '#E3E8F0' : BOX_FILL);
  const body = rows
    .map((row, r) => {
      const y = oy + r * (rowH + gap);
      const ring = r === highlight
        ? `<rect x='${ox - 8}' y='${y - 6}' width='${w - 2 * ox + 16}' height='${rowH + 12}' rx='16' fill='none' stroke='${RING}' stroke-width='5' stroke-dasharray='10 7'/>`
        : '';
      const cells = row
        .map((v, c) => {
          if (c === 0) {
            return `<rect x='${ox}' y='${y}' width='${firstW}' height='${rowH}' rx='12' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
              `<text x='${ox + firstW / 2}' y='${y + 30}' text-anchor='middle' font-size='${fitMono(v, firstW - 16, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(v)}</text>`;
          }
          const x = colX(c);
          const isWord = !/^[0-9]*$/.test(String(v));
          return `<rect x='${x}' y='${y}' width='${cellW}' height='${rowH}' rx='12' fill='${cellFill(v)}' stroke='${INK}' stroke-width='4'/>` +
            `<text x='${x + cellW / 2}' y='${y + (isWord ? 30 : 32)}' text-anchor='middle' font-size='${isWord ? 22 : 28}' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(v)}</text>`;
        })
        .join('');
      return ring + cells;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='20' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    head + body + `</svg>`;
}

// The Week 4 clue picture: a test flight drawn lap by lap over safe open
// ground. Five lap flags sit under the path, each with the number the steps
// box holds on that lap; the gentle drop comes on the lap where steps holds 5
// (ringed). Calm and friendly by design (Character Bible: never scary).
export function lapFlightScene({ label = 'A test flight lap by lap: the ship drops on the lap where steps holds 5' } = {}) {
  const xs = [70, 150, 230, 310, 390];
  const pathY = 92, dropY = 150;
  const flags = xs
    .map((x, i) =>
      `<line x1='${x}' y1='178' x2='${x}' y2='210' stroke='${INK}' stroke-width='4'/>` +
      `<rect x='${x - 22}' y='176' width='44' height='34' rx='8' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
      `<text x='${x}' y='202' text-anchor='middle' font-size='24' font-weight='700' font-family='${ROUND}' fill='${INK}'>${i + 1}</text>`)
    .join('');
  const ship = (x, y) =>
    `<g transform='translate(${x} ${y})'>` +
    `<path d='M-26 0 Q -20 -16, 6 -16 L 22 -16 Q 34 -16, 34 -4 Q 34 8, 20 8 L -18 8 Q -26 8, -26 0 Z' fill='#FFFFFF' stroke='${INK}' stroke-width='4' stroke-linejoin='round'/>` +
    `<circle cx='14' cy='-5' r='6' fill='#A8DADC' stroke='${INK}' stroke-width='3'/>` +
    `<path d='M-8 8 L -2 20 L 8 8 Z' fill='${BOX_FILL}' stroke='${INK}' stroke-width='3' stroke-linejoin='round'/>` +
    `</g>`;
  return `<svg viewBox='0 0 480 260' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='472' height='252' rx='22' fill='${PALETTE.SKY}' stroke='${INK}' stroke-width='5'/>` +
    `<path d='M4 214 L 476 214 L 476 234 Q 476 256, 454 256 L 26 256 Q 4 256, 4 234 Z' fill='#7BC67B' stroke='${INK}' stroke-width='5'/>` +
    `<text x='22' y='44' font-size='22' font-weight='700' font-family="${MONO}" fill='${BLUE}'>steps</text>` +
    `<path d='M30 ${pathY} L 340 ${pathY} Q 370 ${pathY}, 380 ${dropY - 20} Q 386 ${dropY}, 400 ${dropY}' fill='none' stroke='${BLUE}' stroke-width='6' stroke-linecap='round' stroke-dasharray='14 12'/>` +
    `<circle cx='390' cy='193' r='30' fill='none' stroke='${RING}' stroke-width='5' stroke-dasharray='8 6'/>` +
    flags +
    ship(430, dropY) +
    `</svg>`;
}
