// Week 9 card and scene art (Code Crew G2): reading long programs in CHUNKS.
//
// Re-exports the Week 8 job and program helpers (same indent convention) and
// adds chunkScene(): a long program with a labeled bracket beside each chunk
// (a small group of lines that does one thing), the reading strategy of the
// week. Inline SVG only; build.mjs rasterizes it to content-hash PNGs.

import { PALETTE } from '../code-crew-lib/icons.mjs';
import { esc, splitIndent } from './art-w08.mjs';

export * from './art-w08.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const CHUNK_COLORS = ['#457B9D', '#E07A2E', '#2D9B5B', '#6A4FB3'];

function rowFill(text) {
  if (/^(job|do)\b/.test(text)) return '#EEE6FF';
  if (/^(repeat|if|then|otherwise)\b/.test(text)) return '#FFF3D6';
  return '#FFFFFF';
}

// A long program with chunk brackets on the left.
// chunks: [{ from: 1, to: 2, name: 'boxes' }, ...] with 1-based line numbers.
export function chunkScene(lines, chunks, { label = 'A long program read in chunks' } = {}) {
  const rowH = 44, gap = 12, oy = 16, indentPx = 34, charPx = 14.9;
  const labelW = 150; // room for the bracket and the chunk name
  const ox = 16 + labelW;
  const parts = lines.map(splitIndent);
  const need = Math.max(...parts.map((p) => 52 + p.depth * indentPx + p.text.length * charPx + 22));
  const w = ox + Math.max(300, Math.ceil(need)) + 16;
  const h = oy * 2 + lines.length * rowH + (lines.length - 1) * gap;
  const rowY = (i) => oy + i * (rowH + gap);
  const rows = parts
    .map(({ depth, text }, i) => {
      const y = rowY(i);
      const x = ox + depth * indentPx;
      const guide = depth
        ? `<rect x='${ox + 6}' y='${y + 6}' width='${depth * indentPx - 14}' height='${rowH - 12}' rx='6' fill='#C9D0E0'/>`
        : '';
      return guide +
        `<rect x='${x}' y='${y}' width='${w - 16 - x}' height='${rowH}' rx='12' fill='${rowFill(text)}' stroke='${INK}' stroke-width='4'/>` +
        `<rect x='${x + 8}' y='${y + 7}' width='30' height='30' rx='9' fill='${PALETTE.MINT}' stroke='${INK}' stroke-width='3'/>` +
        `<text x='${x + 23}' y='${y + 29}' text-anchor='middle' font-size='20' font-weight='700' font-family='${ROUND}' fill='#457B9D'>${i + 1}</text>` +
        `<text x='${x + 52}' y='${y + 30}' font-size='24' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(text)}</text>`;
    })
    .join('');
  const brackets = chunks
    .map((c, k) => {
      const color = CHUNK_COLORS[k % CHUNK_COLORS.length];
      const top = rowY(c.from - 1) + 4;
      const bottom = rowY(c.to - 1) + rowH - 4;
      const mid = Math.round((top + bottom) / 2);
      const bx = ox - 14;
      const size = Math.min(24, Math.round(112 / (0.6 * Math.max(1, c.name.length))));
      return `<path d='M${bx} ${top} L ${bx - 12} ${top} L ${bx - 12} ${bottom} L ${bx} ${bottom}' fill='none' stroke='${color}' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/>` +
        `<text x='${bx - 22}' y='${mid + 8}' text-anchor='end' font-size='${size}' font-weight='700' font-family='${ROUND}' fill='${color}'>${esc(c.name)}</text>`;
    })
    .join('');
  return `<svg viewBox='0 0 ${w} ${h}' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>${brackets}${rows}</svg>`;
}
