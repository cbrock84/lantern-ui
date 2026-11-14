import { writeFileSync } from "node:fs";
import * as k from "../repo/kit/iso-kit.mjs";
import { kitScript } from "../repo/scripts/inline-kit.mjs";
import { drawGear } from "./gear-figure.mjs";
const theme = process.argv.includes("--dark") ? "dark" : "light";
const { svg, readout } = drawGear(k, 0.6);
const plate = (body, readout) => k.plateHtml({ fig: "Bike Shop · Week 5", title: "54 teeth front · 27 teeth back", hint: "Drag or press → to pedal", readout, body });
const live = `
document.head.insertAdjacentHTML('beforeend','<style>.iso-line.mark{stroke-width:2.4px}</style>');
const k = { iso, depthOf, extrude, slabOf, cylinder, circleRing, ring, pathOf, solidSvg, lineSvg, dotsSvg, fitProjection, haloOf, corners, boxCorners, insetPlan, planOutline, onTop, topTicks, figureSvg };
${drawGear.toString()}
const host = document.querySelector(".iso-plate");
const readEl = document.querySelector("[data-readout]");
let theta = 0.6, target = 0.6, last = performance.now(), auto = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let dragX = null;
host.style.touchAction = "none";
host.addEventListener("pointerdown", (e) => { dragX = e.clientX; auto = false; });
addEventListener("pointerup", () => (dragX = null));
addEventListener("pointermove", (e) => { if (dragX !== null) { target += (e.clientX - dragX) / 60; dragX = e.clientX; } });
host.tabIndex = 0;
host.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { target += Math.PI / 4; auto = false; } if (e.key === "ArrowLeft") { target -= Math.PI / 4; auto = false; } if (e.key === " ") auto = !auto; });
window.setTheta = (t) => { theta = target = t; render(); auto = false; };
function render() {
  const { svg, readout } = drawGear(k, theta);
  const old = host.querySelector("svg.iso-svg");
  old.outerHTML = svg;
  readEl.textContent = readout;
}
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (auto) target += dt * 1.1;
  const next = theta + (target - theta) * Math.min(1, dt * 10);
  if (Math.abs(next - theta) > 1e-4) { theta = next; render(); }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
`;
const html = k.pageHtml({ title: "Gear bench", theme, width: 820, body: plate(svg, readout), script: kitScript() + live });
writeFileSync(new URL(`./gear-bench${theme === "dark" ? "-dark" : ""}.html`, import.meta.url), html);
console.log("wrote", theme);
