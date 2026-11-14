// Week 5 card and scene art ("Is It Over?"): checks compare a memory box with
// a number (over, under, is) and the answer is true or false.
//
// Art is inline SVG wrapped in art() markers by the week file; build.mjs
// rasterizes it to content-hash PNGs. boxGlyph() is a local copy of the
// non-exported memory-box glyph in blocks.mjs so the box looks identical.

import { cardFrame, PALETTE } from '../code-crew-lib/icons.mjs';
import { esc, fitMono } from './art-w04.mjs';

const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const ROUND = 'Fredoka, sans-serif';
const INK = '#1B1B1B';
const BLUE = '#457B9D';
const BOX_FILL = '#F4A259';
const BOX_RIM = '#E07A2E';
const TRUE_BG = '#E6F7EC', TRUE_INK = '#2D9B5B';
// False is drawn calm (soft slate), never an alarming red: a false check is
// an ordinary answer, not a mistake.
const FALSE_BG = '#EEF1F6', FALSE_INK = '#5B6B82';

// Local copy of blocks.mjs boxGlyph(): an open crate with a name tag, and a
// number paper standing inside when it holds a value. 200-wide space.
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

// Evaluate a check the way Nova does: over = bigger than, under = smaller
// than, is = exactly the same number.
export function checkIs(value, op, n) {
  if (op === 'over') return value > n;
  if (op === 'under') return value < n;
  if (op === 'is') return value === n;
  throw new Error(`unknown check word: ${op}`);
}

// A true / false mark drawn at (cx, cy) with radius r.
function mark(ok, cx, cy, r) {
  return ok
    ? `<polyline points='${cx - r * 0.55},${cy + r * 0.05} ${cx - r * 0.12},${cy + r * 0.5} ${cx + r * 0.6},${cy - r * 0.5}' fill='none' stroke='${TRUE_INK}' stroke-width='${Math.round(r * 0.28)}' stroke-linecap='round' stroke-linejoin='round'/>`
    : `<g stroke='${FALSE_INK}' stroke-width='${Math.round(r * 0.26)}' stroke-linecap='round'><line x1='${cx - r * 0.45}' y1='${cy - r * 0.45}' x2='${cx + r * 0.45}' y2='${cy + r * 0.45}'/><line x1='${cx + r * 0.45}' y1='${cy - r * 0.45}' x2='${cx - r * 0.45}' y2='${cy + r * 0.45}'/></g>`;
}

// TF(true) / TF(false): the answer card for a check.
export function TF(ok) {
  return cardFrame(ok ? TRUE_BG : FALSE_BG,
    mark(ok, 100, 78, 52) +
    `<text x='100' y='168' text-anchor='middle' font-size='40' font-weight='700' font-family='${ROUND}' fill='${ok ? TRUE_INK : FALSE_INK}'>${ok ? 'true' : 'false'}</text>`);
}

// A small true / false badge (scene art).
function badge(ok, x, y) {
  return `<rect x='${x}' y='${y}' width='104' height='104' rx='18' fill='${ok ? TRUE_BG : FALSE_BG}' stroke='${INK}' stroke-width='4'/>` +
    mark(ok, x + 52, y + 42, 30) +
    `<text x='${x + 52}' y='${y + 94}' text-anchor='middle' font-size='22' font-weight='700' font-family='${ROUND}' fill='${ok ? TRUE_INK : FALSE_INK}'>${ok ? 'true' : 'false'}</text>`;
}

// compareScene('height', 5, 'over', 3): the box, the question the check asks
// ("over 3?"), and the true / false answer.
export function compareScene(name, value, op, n, { label } = {}) {
  const ok = checkIs(value, op, n);
  const aria = label ?? `The ${name} box holds ${value}. Is it ${op} ${n}? ${ok ? 'True' : 'False'}.`;
  const q = `${op} ${n}?`;
  return `<svg viewBox='0 0 520 220' class='g2-scene-svg' role='img' aria-label='${esc(aria)}'>` +
    `<rect x='6' y='6' width='508' height='208' rx='22' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='5'/>` +
    `<g transform='translate(-4 14)'>${boxGlyph(name, value)}</g>` +
    `<rect x='190' y='80' width='156' height='60' rx='30' fill='#FFF3D6' stroke='${INK}' stroke-width='4'/>` +
    `<text x='268' y='121' text-anchor='middle' font-size='${fitMono(q, 136, 30)}' font-weight='700' font-family="${MONO}" fill='#C97A1B'>${esc(q)}</text>` +
    `<g stroke='${BLUE}' stroke-width='8' stroke-linecap='round' stroke-linejoin='round' fill='none'><polyline points='356,110 384,110'/><polyline points='372,98 386,110 372,122'/></g>` +
    badge(ok, 398, 58) +
    `</svg>`;
}

// numberLineScene(3, 'over'): the numbers 0 to 8; the ones that make the
// check true are filled green, and the check number itself is ringed.
export function numberLineScene(n, op, { label } = {}) {
  const nums = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const aria = label ?? `Numbers 0 to 8. The numbers ${op} ${n} are green. ${n} is ringed.`;
  const x0 = 46, step = 54, cy = 110;
  const dots = nums
    .map((k) => {
      const x = x0 + k * step;
      const ok = checkIs(k, op, n);
      const ring = k === n
        ? `<circle cx='${x}' cy='${cy}' r='30' fill='none' stroke='${BOX_RIM}' stroke-width='5' stroke-dasharray='8 6'/>`
        : '';
      return ring +
        `<circle cx='${x}' cy='${cy}' r='22' fill='${ok ? '#9BE0B0' : '#FFFFFF'}' stroke='${INK}' stroke-width='4'/>` +
        `<text x='${x}' y='${cy + 9}' text-anchor='middle' font-size='26' font-weight='700' font-family='${ROUND}' fill='${INK}'>${k}</text>`;
    })
    .join('');
  const q = `${op} ${n}`;
  return `<svg viewBox='0 0 520 200' class='g2-scene-svg' role='img' aria-label='${esc(aria)}'>` +
    `<rect x='6' y='6' width='508' height='188' rx='22' fill='#E8F5FF' stroke='${INK}' stroke-width='5'/>` +
    `<rect x='190' y='22' width='140' height='44' rx='22' fill='#FFF3D6' stroke='${INK}' stroke-width='4'/>` +
    `<text x='260' y='53' text-anchor='middle' font-size='${fitMono(q, 120, 26)}' font-weight='700' font-family="${MONO}" fill='#C97A1B'>${esc(q)}</text>` +
    `<line x1='24' y1='${cy}' x2='496' y2='${cy}' stroke='${BLUE}' stroke-width='6' stroke-linecap='round'/>` +
    dots +
    `<circle cx='70' cy='170' r='10' fill='#9BE0B0' stroke='${INK}' stroke-width='3'/>` +
    `<text x='88' y='178' font-size='20' font-weight='700' font-family='${ROUND}' fill='${INK}'>true</text>` +
    `<circle cx='170' cy='170' r='10' fill='#FFFFFF' stroke='${INK}' stroke-width='3'/>` +
    `<text x='188' y='178' font-size='20' font-weight='700' font-family='${ROUND}' fill='${INK}'>false</text>` +
    `</svg>`;
}

// threeChecksScene('height', 4, 3): one box, three checks against the same
// number (over, under, is), each with its true / false answer.
export function threeChecksScene(name, value, n, { label } = {}) {
  const ops = ['over', 'under', 'is'];
  const aria = label ?? `The ${name} box holds ${value}. ` + ops.map((op) => `${op} ${n} is ${checkIs(value, op, n)}`).join(', ') + '.';
  const rows = ops
    .map((op, i) => {
      const y = 22 + i * 64;
      const ok = checkIs(value, op, n);
      const q = `${name} ${op} ${n}`;
      return `<rect x='200' y='${y}' width='200' height='52' rx='14' fill='#FFF3D6' stroke='${INK}' stroke-width='4'/>` +
        `<text x='300' y='${y + 34}' text-anchor='middle' font-size='${fitMono(q, 180, 24)}' font-weight='700' font-family="${MONO}" fill='${INK}'>${esc(q)}</text>` +
        `<rect x='414' y='${y}' width='92' height='52' rx='14' fill='${ok ? TRUE_BG : FALSE_BG}' stroke='${INK}' stroke-width='4'/>` +
        `<text x='460' y='${y + 35}' text-anchor='middle' font-size='24' font-weight='700' font-family='${ROUND}' fill='${ok ? TRUE_INK : FALSE_INK}'>${ok ? 'true' : 'false'}</text>`;
    })
    .join('');
  return `<svg viewBox='0 0 520 230' class='g2-scene-svg' role='img' aria-label='${esc(aria)}'>` +
    `<rect x='6' y='6' width='508' height='218' rx='22' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='5'/>` +
    `<g transform='translate(-6 22)'>${boxGlyph(name, value)}</g>` +
    rows + `</svg>`;
}

// The two paper answer cards for the Saturday quest, side by side.
export function tfPairScene({ label = 'Two paper cards: one says true, one says false' } = {}) {
  return `<svg viewBox='0 0 420 220' class='g2-scene-svg' role='img' aria-label='${esc(label)}'>` +
    `<rect x='6' y='6' width='408' height='208' rx='22' fill='${PALETTE.CREAM}' stroke='${INK}' stroke-width='5'/>` +
    `<g transform='translate(40 30) rotate(-4)'><rect x='0' y='0' width='150' height='160' rx='18' fill='${TRUE_BG}' stroke='${INK}' stroke-width='5'/>${mark(true, 75, 64, 42)}<text x='75' y='140' text-anchor='middle' font-size='34' font-weight='700' font-family='${ROUND}' fill='${TRUE_INK}'>true</text></g>` +
    `<g transform='translate(230 30) rotate(4)'><rect x='0' y='0' width='150' height='160' rx='18' fill='${FALSE_BG}' stroke='${INK}' stroke-width='5'/>${mark(false, 75, 64, 42)}<text x='75' y='140' text-anchor='middle' font-size='34' font-weight='700' font-family='${ROUND}' fill='${FALSE_INK}'>false</text></g>` +
    `</svg>`;
}
