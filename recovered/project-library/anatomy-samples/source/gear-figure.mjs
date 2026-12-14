// Bike Shop week 5 bench model: 54-tooth chain ring drives a 27-tooth cog (Exploratorium gear-ratio example).
// drawGear(k, theta) is self-contained so the same source runs in Node and in the page.
export function drawGear(k, theta, W = 760, H = 470) {
  const FRONT = { c: [-80, 0], teeth: 54, r: 58 };
  const BACK = { c: [90, 0], teeth: 27, r: 29 };
  const PLATE = { x: -152, y: -72, w: 282, d: 144, r: 10 };
  const POST_H = 18, GEAR_H = 4, TOP = POST_H + GEAR_H;
  const P = k.fitProjection(
    [...k.boxCorners(PLATE, -14, 0), [-80, 0, 52], [BACK.c[0] + 40, 0, 30]],
    W, H, { pad: 28, azimuth: 40 },
  );
  const at = (p) => k.iso(p, P);
  const S = (paths, style) => k.solidSvg(paths, style);
  const L = (d, style) => k.lineSvg(d, style);
  const out = [];

  // bench plate
  out.push(`<path class="iso-halo" d="${k.haloOf(PLATE, -14, 14, P)}"/>`);
  out.push(S(k.slabOf(PLATE, -12, 12, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 6), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 12);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.4, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(k.dotsSvg(screws.map(([x, y]) => at([x, y, 0])), { size: 0.6 }));
  const ruler = { x: -136, y: 54, w: 250, d: 8, r: 1 };
  out.push(S(k.slabOf(ruler, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(ruler.x + 4, ruler.x + ruler.w - 4, 5, 5, ruler.y + 0.8, 0.6, [2, 3.8], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));

  const toothOf = ({ c: [cx, cy], teeth, r }, a) => {
    const h = Math.PI / teeth;
    return [[-0.5 * h, r - 3], [-0.28 * h, r + 2.4], [0.28 * h, r + 2.4], [0.5 * h, r - 3]].map(([da, rr]) => [cx + rr * Math.cos(a + da), cy + rr * Math.sin(a + da)]);
  };
  const polar = ([cx, cy], rr, a, z) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a), z];

  const gear = (g, angle, arms, mark) => {
    const [cx, cy] = g.c;
    out.push(S(k.cylinder(cx, cy, 7, 0, POST_H, P, 28), { tone: "mid" }));
    const near = [], far = [];
    for (let i = 0; i < g.teeth; i++) {
      const a = angle + (i / g.teeth) * Math.PI * 2;
      const tip = polar(g.c, g.r, a, POST_H);
      (k.depthOf(tip, P) > k.depthOf([cx, cy, POST_H], P) ? near : far).push([k.depthOf(tip, P), S(k.extrude(toothOf(g, a), POST_H, GEAR_H, P, { convex: true }), { tone: "hi", lit: true })]);
    }
    const sorted = (list) => list.sort((p, q) => p[0] - q[0]).map(([, svg]) => svg).join("");
    out.push(sorted(far));
    out.push(S(k.cylinder(cx, cy, g.r - 2.4, POST_H, GEAR_H, P, 96, 0.6), { tone: "hi", lit: true }));
    out.push(sorted(near));
    out.push(L(k.ring(cx, cy, g.r - 6, TOP, P, 64), { tone: "lo" }));
    out.push(L(k.ring(cx, cy, g.r - 9, TOP, P, 64), { tone: "faint" }));
    // spider arms and bolts turn with the gear
    const armD = [], bolts = [];
    for (let i = 0; i < arms; i++) {
      const a = angle + (i / arms) * Math.PI * 2;
      armD.push(k.pathOf([at(polar(g.c, 11, a - 0.12, TOP)), at(polar(g.c, g.r - 9, a - 0.06, TOP))]));
      armD.push(k.pathOf([at(polar(g.c, 11, a + 0.12, TOP)), at(polar(g.c, g.r - 9, a + 0.06, TOP))]));
      bolts.push(at(polar(g.c, g.r - 12, a, TOP)));
    }
    out.push(L(armD.join(""), { tone: "mid" }));
    out.push(k.dotsSvg(bolts, { size: 1.1, tone: "hi" }));
    // chalk mark, like the Exploratorium "mark the wheel and count turns" activity
    out.push(L(k.pathOf([at(polar(g.c, 12, angle, TOP + 0.2)), at(polar(g.c, g.r - 3, angle, TOP + 0.2))]), { tone: mark, className: "mark" }));
  };

  const front = theta, back = theta * (FRONT.teeth / BACK.teeth);
  gear(FRONT, front, 5, "red");
  gear(BACK, back, 4, "green");
  out.push(S(k.cylinder(BACK.c[0], BACK.c[1], 8, TOP, 5, P, 32, 0.8), { tone: "hi" }));
  out.push(k.dotsSvg([at([BACK.c[0], BACK.c[1], TOP + 5])], { size: 1.2, tone: "hi" }));

  // chain: open loop around both pitch circles; links advance with the chain ring
  const r1 = FRONT.r, r2 = BACK.r, [x1] = FRONT.c, [x2] = BACK.c, d = x2 - x1;
  const phi = Math.PI / 2 + Math.asin((r1 - r2) / d);
  const loop = [];
  const arc = (cx, r, a0, a1, n) => { for (let i = 0; i <= n; i++) loop.push([cx + r * Math.cos(a0 + (a1 - a0) * i / n), r * Math.sin(a0 + (a1 - a0) * i / n)]); };
  arc(x2, r2, phi, -phi, 60);
  arc(x1, r1, -phi, -2 * Math.PI + phi, 160);
  loop.push(loop[0]);
  const seg = loop.slice(1).map((p, i) => Math.hypot(p[0] - loop[i][0], p[1] - loop[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  const pointAt = (s) => {
    s = ((s % total) + total) % total;
    for (let i = 0; i < seg.length; i++) {
      if (s <= seg[i]) { const t = s / seg[i]; return [loop[i][0] + (loop[i + 1][0] - loop[i][0]) * t, loop[i][1] + (loop[i + 1][1] - loop[i][1]) * t]; }
      s -= seg[i];
    }
    return loop[0];
  };
  const pitch = (2 * Math.PI * r1) / FRONT.teeth;
  const count = Math.round(total / pitch), step = total / count;
  const zc = TOP + 1.2;
  const rollers = [];
  for (let i = 0; i < count; i++) rollers.push(pointAt(i * step - theta * r1));
  const side = (off) => rollers.map((p, i) => {
    const q = rollers[(i + 1) % count], dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1;
    const ox = (-dy / n) * off, oy = (dx / n) * off, inset = 0.18;
    return k.pathOf([at([p[0] + dx * inset + ox, p[1] + dy * inset + oy, zc]), at([q[0] - dx * inset + ox, q[1] - dy * inset + oy, zc])]);
  }).join("");
  out.push(`<g class="chain">${L(side(1.7), { tone: "hi" })}${L(side(-1.7), { tone: "hi" })}</g>`);
  out.push(`<g class="rollers">${rollers.map(([x, y]) => k.ring(x, y, 1.5, zc, P, 10)).map((d) => L(d, { tone: "hi" })).join("")}</g>`);

  // crank arm and pedal handle on the chain ring
  const ca = front + Math.PI;
  const crank = [];
  for (let i = 0; i <= 12; i++) crank.push(polar(FRONT.c, 6, ca + Math.PI / 2 + (Math.PI * i) / 12, 0).slice(0, 2));
  for (let i = 0; i <= 12; i++) crank.push(polar(polar(FRONT.c, 46, ca, 0).slice(0, 2), 5, ca - Math.PI / 2 + (Math.PI * i) / 12, 0).slice(0, 2));
  out.push(S(k.cylinder(FRONT.c[0], FRONT.c[1], 11, TOP, 3, P, 32, 0.8), { tone: "hi" }));
  out.push(S(k.extrude(crank, TOP + 3, 4, P, { convex: true, bevel: 0.6 }), { tone: "hi", lit: true }));
  const [hx, hy] = polar(FRONT.c, 46, ca, 0);
  out.push(S(k.cylinder(hx, hy, 3.6, TOP + 7, 22, P, 28, 0.6), { tone: "hi" }));
  out.push(k.dotsSvg([at([FRONT.c[0], FRONT.c[1], TOP + 7])], { size: 1.3, tone: "hi" }));

  const pedalTurns = theta / (2 * Math.PI);
  const readout = `pedal turns ${pedalTurns.toFixed(2)} · back gear turns ${(pedalTurns * FRONT.teeth / BACK.teeth).toFixed(2)}`;
  return { svg: k.figureSvg({ width: W, height: H, label: "A bench model of a bike drivetrain: a 54-tooth chain ring with a crank turns a 27-tooth back gear through a chain.", body: out }), readout };
}
