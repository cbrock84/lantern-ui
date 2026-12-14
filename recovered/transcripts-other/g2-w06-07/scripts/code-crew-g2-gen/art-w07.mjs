// Week 7 card and scene art ("Name a Job"): the job card (a folder whose tab
// carries the job line), the job name tag, and a job card drawn beside the
// program that calls it.
//
// Scope rule (course-wide, as G1): a line ending in `:` owns the lines under
// it until a `stop` line or the end of its card. So a job's definition is
// always drawn as its OWN card or folder, separate from the program that runs
// it with `do name`.
//
// Same conventions as blocks.mjs and art-w06.mjs: 200x200 framed cards via
// cardFrame, wide scenes as standalone SVGs with an aria-label, every
// authored string escaped. build.mjs rasterizes all of it.

import { cardFrame, PALETTE } from '../code-crew-lib/icons.mjs';
import { esc, fitMono, isKeywordLine } from './art-w06.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const TAB = '#F4A259';
const WARM = '#FFF3D6';
const BLUE = '#457B9D';

// A job name tag: a luggage-style tag with the small word job on top and the
// job name big underneath (the answer card for "which job runs?" rounds).
export function JOBTAG(name) {
  return cardFrame(PALETTE.CREAM,
    `<path d='M46 60 L 70 36 L 164 36 Q 172 36, 172 44 L 172 156 Q 172 164, 164 164 L 70 164 L 46 140 Z' fill='${TAB}' stroke='${INK}' stroke-width='5' stroke-linejoin='round'/>` +
    `<circle cx='66' cy='100' r='8' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='4'/>` +
    `<text x='124' y='82' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${INK}'>job</text>` +
    `<text x='124' y='124' text-anchor='middle' font-size='${fitMono(name, 88, 28)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(name)}</text>`);
}

// A folder shape at (x, y), w wide and h tall, with a tab on its top left.
function folder(x, y, w, h, tabW) {
  return `<path d='M${x} ${y + 12} Q ${x} ${y}, ${x + 12} ${y} L ${x + tabW - 10} ${y} Q ${x + tabW} ${y}, ${x + tabW + 5} ${y + 10} L ${x + tabW + 10} ${y + 24} L ${x + w - 12} ${y + 24} Q ${x + w} ${y + 24}, ${x + w} ${y + 36} L ${x + w} ${y + h - 12} Q ${x + w} ${y + h}, ${x + w - 12} ${y + h} L ${x + 12} ${y + h} Q ${x} ${y + h}, ${x} ${y + h - 12} Z' fill='${TAB}' stroke='${INK}' stroke-width='5' stroke-linejoin='round'/>`;
}

// A job card for rounds: the folder with `job name:` on its tab and up to
// three of its lines inside.
export function JOBCARD(name, lines) {
  const head = `job ${name}:`;
  const n = lines.length;
  const gap = 6;
  const rowH = Math.min(32, Math.floor((116 - (n - 1) * gap) / n));
  const longest = Math.max(...lines.map((l) => l.length));
  const fontSize = Math.min(17, Math.floor(130 / (0.62 * longest)), Math.floor(rowH * 0.62));
  const y0 = 64 + Math.round((116 - (n * rowH + (n - 1) * gap)) / 2);
  const rows = lines
    .map((l, i) => {
      const y = y0 + i * (rowH + gap);
      return `<rect x='34' y='${y}' width='132' height='${rowH}' rx='8' fill='#FFFFFF' stroke='${INK}' stroke-width='3'/>` +
        `<text x='100' y='${y + Math.round(rowH / 2 + fontSize * 0.36)}' text-anchor='middle' font-size='${fontSize}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(l)}</text>`;
    })
    .join('');
  return cardFrame(PALETTE.CREAM,
    folder(22, 24, 156, 162, 104) +
    `<text x='30' y='44' font-size='${fitMono(head, 96, 17)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(head)}</text>` +
    rows);
}

// Draw one job folder at (x, y) in a scene; returns { svg, h }.
function jobFolder(x, y, w, name, lines) {
  const rowH = 40, gap = 8, top = 40;
  const h = top + lines.length * rowH + (lines.length - 1) * gap + 16;
  const head = `job ${name}:`;
  const rows = lines
    .map((l, i) => {
      const ry = y + top + i * (rowH + gap);
      return `<rect x='${x + 16}' y='${ry}' width='${w - 32}' height='${rowH}' rx='11' fill='#FFFFFF' stroke='${INK}' stroke-width='4'/>` +
        `<text x='${x + 30}' y='${ry + 27}' font-size='${fitMono(l, w - 60, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(l)}</text>`;
    })
    .join('');
  const svg = folder(x, y, w, h, Math.min(w - 40, 190)) +
    `<text x='${x + 12}' y='${y + 19}' font-size='${fitMono(head, Math.min(w - 40, 190) - 8, 20)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(head)}</text>` +
    rows;
  return { svg, h };
}

// One job as a standalone illustration (Monday's "meet a job", Saturday's
// paper job card).
export function jobScene(name, lines, { label } = {}) {
  const w = 440;
  const { svg, h } = jobFolder(20, 16, w - 40, name, lines);
  const aria = label ?? `A job card named ${name} holding ${lines.length} lines`;
  return `<svg viewBox='0 0 ${w} ${h + 32}' class='g2-scene-svg' role='img' aria-label='${esc(aria)}'>${svg}</svg>`;
}

// Job cards on the left, the program that uses them on the right. Each do
// line gets an orange arrow pointing back to the job card it runs.
//   jobs: [{ name, lines }], program: [line, ...]
export function jobProgramScene(jobs, program, { label = 'Job cards beside a program' } = {}) {
  const w = 760, colJ = 20, jobW = 320, colP = 400, progW = 340;
  const rowH = 44, gap = 10, oy = 24;
  let y = oy;
  const placed = jobs.map((j) => {
    const f = jobFolder(colJ, y, jobW, j.name, j.lines);
    const out = { ...j, y, h: f.h, svg: f.svg };
    y += f.h + 20;
    return out;
  });
  const progH = program.length * rowH + (program.length - 1) * gap;
  const h = Math.max(y - 20, oy + progH) + 24;
  const progRows = program
    .map((line, i) => {
      const ry = oy + i * (rowH + gap);
      const bg = isKeywordLine(line) ? WARM : '#FFFFFF';
      return `<rect x='${colP}' y='${ry}' width='${progW}' height='${rowH}' rx='12' fill='${bg}' stroke='${INK}' stroke-width='4'/>` +
        `<rect x='${colP + 8}' y='${ry + 7}' width='30' height='30' rx='9' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${colP + 23}' y='${ry + 29}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='${BLUE}'>${i + 1}</text>` +
        `<text x='${colP + 50}' y='${ry + 30}' font-size='${fitMono(line, progW - 62, 22)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(line)}</text>`;
    })
    .join('');
  const arrows = program
    .map((line, i) => {
      const m = /\bdo ([a-z]+)$/.exec(line);
      const job = m && placed.find((p) => p.name === m[1]);
      if (!job) return '';
      const y1 = oy + i * (rowH + gap) + rowH / 2;
      const y2 = job.y + Math.min(job.h / 2, 60);
      const x1 = colP - 4, x2 = colJ + jobW + 6;
      return `<path d='M${x1} ${y1} C ${x1 - 34} ${y1}, ${x2 + 34} ${y2}, ${x2 + 4} ${y2}' fill='none' stroke='#E07A2E' stroke-width='5' stroke-linecap='round'/>` +
        `<polyline points='${x2 + 16},${y2 - 9} ${x2 + 3},${y2} ${x2 + 16},${y2 + 9}' fill='none' stroke='#E07A2E' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/>`;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    placed.map((p) => p.svg).join('') + progRows + arrows + `</svg>`;
}
