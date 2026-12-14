// Week 8 card and scene art (Code Crew G2): named JOBS that use memory boxes.
//
// Week files import from here; blocks.mjs stays untouched. Everything is
// inline SVG that build.mjs rasterizes to content-hash PNGs (never lands in
// the JSON). Week 9 reuses these helpers (art-w09.mjs re-exports them).
//
// Program layout convention used by these helpers (and by weeks 8 and 9):
// a line that ends with a colon (`job climb:`, `repeat 3 times:`) owns the
// lines tucked under it, and those lines are written with two leading spaces.
// The workbook renders `code` blocks in a <pre>, so the indent shows on screen;
// the scenes and cards below draw the same indent explicitly.

import { cardFrame, PALETTE } from '../code-crew-lib/icons.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
// Row tints: warm for checks and loops (as G1), soft violet for job lines.
const WARM = '#FFF3D6';
const JOB_TINT = '#EEE6FF';
const JOB_INK = '#6A4FB3';

// Escape a string for a single-quoted SVG attribute or text node (copied from
// blocks.mjs, where it is not exported).
export function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll("'", '&apos;')
    .replaceAll('"', '&quot;');
}

// Split a program line into its indent depth (two spaces per level) and text.
export function splitIndent(line) {
  const m = /^( *)(.*)$/.exec(String(line));
  return { depth: Math.floor(m[1].length / 2), text: m[2] };
}

// Row fill for one program line.
function rowFill(text) {
  if (/^(job|do)\b/.test(text)) return JOB_TINT;
  if (/^(repeat|if|then|otherwise)\b/.test(text)) return WARM;
  return '#FFFFFF';
}

// A whole program as one illustration: numbered rows, indented rows drawn
// with a step-in and a thin guide bar so kids see which lines a job or a
// repeat owns. Width grows with the longest line so nothing clips.
export function progScene(lines, { label = 'A program' } = {}) {
  const rowH = 44, gap = 12, ox = 16, oy = 16, indentPx = 34, charPx = 14.9;
  const parts = lines.map(splitIndent);
  const need = Math.max(...parts.map((p) => 52 + p.depth * indentPx + p.text.length * charPx + 22));
  const w = Math.max(320, Math.ceil(need) + ox * 2);
  const h = oy * 2 + lines.length * rowH + (lines.length - 1) * gap;
  const rows = parts
    .map(({ depth, text }, i) => {
      const y = oy + i * (rowH + gap);
      const x = ox + depth * indentPx;
      const guide = depth
        ? `<rect x='${ox + 6}' y='${y + 6}' width='${depth * indentPx - 14}' height='${rowH - 12}' rx='6' fill='#C9D0E0'/>`
        : '';
      return guide +
        `<rect x='${x}' y='${y}' width='${w - ox - x}' height='${rowH}' rx='12' fill='${rowFill(text)}' stroke='${INK}' stroke-width='4'/>` +
        `<rect x='${x + 8}' y='${y + 7}' width='30' height='30' rx='9' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${x + 23}' y='${y + 29}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='#457B9D'>${i + 1}</text>` +
        `<text x='${x + 52}' y='${y + 30}' font-size='24' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(text)}</text>`;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>${rows}</svg>`;
}

// A short program (up to 7 lines) on ONE card, indent drawn as a step-in.
// Used as the shown card in prediction rounds.
export function PROG(lines) {
  const n = lines.length;
  const gap = n > 5 ? 4 : 7;
  const rowH = Math.min(32, Math.floor((164 - (n - 1) * gap) / n));
  const totalH = n * rowH + (n - 1) * gap;
  const y0 = Math.round(100 - totalH / 2);
  const parts = lines.map(splitIndent);
  const indentPx = 12;
  const longest = Math.max(...parts.map((p) => p.text.length + p.depth * 1.2));
  const fontSize = Math.min(17, Math.floor(138 / (0.62 * longest)), rowH - 8);
  const rows = parts
    .map(({ depth, text }, i) => {
      const y = y0 + i * (rowH + gap);
      const x = 24 + depth * indentPx;
      const width = 152 - depth * indentPx;
      return `<rect x='${x}' y='${y}' width='${width}' height='${rowH}' rx='8' fill='${rowFill(text)}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${x + 7}' y='${y + Math.round(rowH / 2 + fontSize * 0.36)}' font-size='${fontSize}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(text)}</text>`;
    })
    .join('');
  return cardFrame(bg, rows);
}

export const JOBCARD = (name, lines) => PROG([`job ${name}:`, ...lines], JOB_TINT);

// Split up to 4 words into 1-2 balanced rows (copied from G1 blocks.mjs).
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

// A job line card (`job climb:` or `do climb`): the G1 line card, tinted
// violet so job lines read as their own kind of line.
export function JOBLINE(text, num) {
  const rows = lineRows(text);
  const longest = Math.max(...rows.map((r) => r.length));
  const fontSize = Math.min(30, Math.round(150 / (0.62 * longest)));
  const ys = rows.length === 1 ? [118] : [100, 140];
  const chip = Number.isInteger(num)
    ? `<rect x='24' y='24' width='34' height='34' rx='10' fill='#D9CCFF' stroke='${INK}' stroke-width='3'/><text x='41' y='48' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${JOB_INK}'>${num}</text>`
    : '';
  const textEls = rows
    .map((r, i) => `<text x='100' y='${ys[i]}' text-anchor='middle' font-size='${fontSize}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(r)}</text>`)
    .join('');
  return cardFrame(JOB_TINT, `${chip}${textEls}`);
}

// A job name tag card (the answer card for "which job did it?").
export function JOBTAG(name) {
  const size = Math.min(34, Math.round(140 / (0.62 * Math.max(1, name.length))));
  return cardFrame(JOB_TINT,
    `<rect x='30' y='52' width='140' height='96' rx='16' fill='#FFFFFF' stroke='${INK}' stroke-width='5'/>` +
    `<rect x='30' y='52' width='140' height='30' rx='14' fill='#D9CCFF' stroke='${INK}' stroke-width='5'/>` +
    `<text x='100' y='75' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${JOB_INK}'>job</text>` +
    `<text x='100' y='${124 + Math.round((size - 30) / 3)}' text-anchor='middle' font-size='${size}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(name)}</text>`);
}

// A big number with a small word under it ("3 times", "0 times").
export function TIMES(n, word = 'times') {
  return cardFrame('#FFF6E5',
    `<text x='100' y='118' text-anchor='middle' font-size='92' font-weight='700' font-family='${ROUND}' fill='#457B9D'>${esc(n)}</text>` +
    `<text x='100' y='162' text-anchor='middle' font-size='28' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(word)}</text>`);
}

// A job drawn as a violet folder: the name tab on top and its lines inside.
// closed: true draws the lines folded away (grey bars and a question chip),
// for the auto-pilot job the crew has not opened yet.
export function jobScene(name, lines, { closed = false, label } = {}) {
  const rowH = 40, gap = 10;
  const n = closed ? 3 : lines.length;
  const w = 460;
  const h = 96 + n * rowH + (n - 1) * gap + 30;
  const aria = label ?? (closed ? `The ${name} job, folded shut` : `The ${name} job and its lines`);
  const tabText = `job ${name}:`;
  const tabW = Math.max(180, Math.round(tabText.length * 15 + 40));
  const inner = closed
    ? [0, 1, 2].map((i) => {
        const y = 92 + i * (rowH + gap);
        return `<rect x='44' y='${y}' width='${[300, 250, 280][i]}' height='${rowH}' rx='12' fill='#E4E0EE' stroke='#B7AFCB' stroke-width='3' stroke-dasharray='10 8'/>`;
      }).join('') +
      `<circle cx='${w - 70}' cy='${92 + rowH + gap + rowH / 2}' r='34' fill='#FCBF49' stroke='${INK}' stroke-width='5'/>` +
      `<text x='${w - 70}' y='${92 + rowH + gap + rowH / 2 + 17}' text-anchor='middle' font-size='48' font-weight='700' font-family='${ROUND}' fill='${INK}'>?</text>`
    : lines.map((l, i) => {
        const y = 92 + i * (rowH + gap);
        return `<rect x='44' y='${y}' width='${w - 44 - 36}' height='${rowH}' rx='12' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
          `<text x='62' y='${y + 28}' font-size='24' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(l)}</text>`;
      }).join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(aria)}'>` +
    `<rect x='14' y='20' width='${tabW}' height='52' rx='14' fill='#D9CCFF' stroke='${INK}' stroke-width='5'/>` +
    `<text x='32' y='55' font-size='26' font-weight='700' font-family="${MONO}" fill='${JOB_INK}'>${esc(tabText)}</text>` +
    `<rect x='14' y='64' width='${w - 28}' height='${h - 78}' rx='20' fill='${JOB_TINT}' stroke='${INK}' stroke-width='5'/>` +
    inner +
    `</svg>`;
}

// Nova's job logbook: which job was running, the line that ran, and what the
// box held after it. rows: [[job, line, value], ...]; job '' means the main
// program was running.
export function jobLogScene(rows, { boxName = 'box', label = 'A logbook of which job ran each line' } = {}) {
  const rowH = 44, gap = 10, oy = 60;
  const jobW = 120, codeW = 290, w = 16 + jobW + 12 + codeW + 24 + 90 + 16;
  const h = oy + rows.length * rowH + (rows.length - 1) * gap + 18;
  const xJob = 16, xCode = xJob + jobW + 12, xVal = xCode + codeW + 24;
  const head =
    `<text x='${xJob + jobW / 2}' y='40' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${JOB_INK}'>job</text>` +
    `<text x='${xCode + 12}' y='40' font-size='22' font-weight='700' font-family='${ROUND}' fill='#457B9D'>line</text>` +
    `<text x='${xVal + 45}' y='40' text-anchor='middle' font-size='22' font-weight='700' font-family="${MONO}" fill='#457B9D'>${esc(boxName)}</text>`;
  const fit = (t, px, cap) => Math.min(cap, Math.round(px / (0.62 * Math.max(1, String(t).length))));
  const body = rows
    .map(([job, line, v], i) => {
      const y = oy + i * (rowH + gap);
      const jobCell = job
        ? `<rect x='${xJob}' y='${y}' width='${jobW}' height='${rowH}' rx='12' fill='#D9CCFF' stroke='${INK}' stroke-width='4'/>` +
          `<text x='${xJob + jobW / 2}' y='${y + 29}' text-anchor='middle' font-size='${fit(job, jobW - 16, 20)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(job)}</text>`
        : `<rect x='${xJob}' y='${y}' width='${jobW}' height='${rowH}' rx='12' fill='#F4F4F4' stroke='#C9D0E0' stroke-width='3'/>`;
      return jobCell +
        `<rect x='${xCode}' y='${y}' width='${codeW}' height='${rowH}' rx='12' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
        `<text x='${xCode + 12}' y='${y + 30}' font-size='${fit(line, codeW - 24, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(line)}</text>` +
        `<rect x='${xVal}' y='${y}' width='90' height='${rowH}' rx='12' fill='#F4A259' stroke='${INK}' stroke-width='4'/>` +
        `<text x='${xVal + 45}' y='${y + 32}' text-anchor='middle' font-size='28' font-weight='700' font-family='${ROUND}' fill='${INK}'>${esc(v)}</text>`;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='20' fill='#E8F5FF' stroke='${INK}' stroke-width='4'/>` +
    head + body + `</svg>`;
}

// The Week 8 clue: Nova's slow replay of a test flight. The same calm flight
// path as the Week 1 map (level, then the gentle drop at the same spot), with
// the running job lit up along the way: takeoff at the start, and the job
// named check height lit exactly where the drop happens. Safe open ground,
// friendly and calm (Character Bible: no scary imagery).
export function jobReplayScene({ label = 'Nova replays a test flight. The drop happens while the check height job is lit.' } = {}) {
  const ship = (x, y) =>
    `<g transform='translate(${x} ${y})'>` +
    `<path d='M-26 0 Q -20 -16, 6 -16 L 22 -16 Q 34 -16, 34 -4 Q 34 8, 20 8 L -18 8 Q -26 8, -26 0 Z' fill='#FFFFFF' stroke='${INK}' stroke-width='4' stroke-linejoin='round'/>` +
    `<circle cx='14' cy='-5' r='6' fill='#A8DADC' stroke='${INK}' stroke-width='3'/>` +
    `<path d='M-8 8 L -2 20 L 8 8 Z' fill='#F4A259' stroke='${INK}' stroke-width='3' stroke-linejoin='round'/>` +
    `</g>`;
  const tag = (x, y, text, fill) =>
    `<rect x='${x}' y='${y}' width='${text.length * 13 + 24}' height='34' rx='10' fill='${fill}' stroke='${INK}' stroke-width='4'/>` +
    `<text x='${x + 12}' y='${y + 24}' font-size='20' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(text)}</text>`;
  return `<svg viewBox='0 0 520 280' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='4' y='4' width='512' height='272' rx='22' fill='${PALETTE.SKY}' stroke='${INK}' stroke-width='5'/>` +
    // the lit band where check height runs (soft violet glow)
    `<rect x='208' y='60' width='112' height='170' rx='18' fill='#EEE6FF' stroke='${JOB_INK}' stroke-width='4' stroke-dasharray='12 8'/>` +
    `<path d='M4 234 L 516 234 L 516 254 Q 516 276, 494 276 L 26 276 Q 4 276, 4 254 Z' fill='#7BC67B' stroke='${INK}' stroke-width='5'/>` +
    // takeoff climb, level cruise, the gentle dip, level again
    `<path d='M30 214 Q 60 214, 80 160 Q 96 112, 130 112 L 210 112 Q 240 112, 252 148 Q 264 180, 282 148 Q 296 112, 326 112 L 440 112' fill='none' stroke='#457B9D' stroke-width='6' stroke-linecap='round' stroke-dasharray='14 12'/>` +
    `<circle cx='267' cy='170' r='20' fill='none' stroke='#E07A2E' stroke-width='5' stroke-dasharray='8 6'/>` +
    tag(26, 20, 'takeoff', '#D9CCFF') +
    tag(190, 20, 'check height', '#FCBF49') +
    ship(468, 112) +
    `</svg>`;
}
