import { chromium } from "/opt/node22/lib/node_modules/playwright/index.mjs";
import { mkdirSync } from "node:fs";
const [page_, outDir, n = "240", turns = "2"] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" });
const page = await browser.newPage({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 2 });
await page.goto("file://" + page_);
await page.waitForTimeout(500);
const el = await page.$(".iso-plate");
const N = +n;
for (let i = 0; i < N; i++) {
  const t = i / (N - 1), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  await page.evaluate((th) => window.setTheta(th), e * +turns * 2 * Math.PI);
  await el.screenshot({ path: `${outDir}/f${String(i).padStart(4, "0")}.png` });
}
await browser.close();
console.log("frames", N);
