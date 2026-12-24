import { chromium } from "playwright-core";

const url = process.env.CAPTURE_URL || "http://127.0.0.1:1437";
const selectors = (process.argv[2] || [
  ".workspace-tab.active",
  ".workspace-tabs",
  ".collaborators",
  ".share-button",
  ".repo-switcher",
  ".create-pr",
].join(",")).split(",");

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--force-color-profile=srgb", "--disable-lcd-text", "--font-render-hinting=none"],
});
const page = await browser.newPage({ viewport: { width: 1107, height: 703 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 10000 });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

const data = await page.evaluate((sels) => {
  const round = (n) => Math.round(n * 10) / 10;
  return sels.map((sel) => {
    const elements = [...document.querySelectorAll(sel)];
    if (!elements.length) return { sel, missing: true };
    return {
      sel,
      count: elements.length,
      boxes: elements.slice(0, 14).map((el) => {
        const r = el.getBoundingClientRect();
        return { x: round(r.x), y: round(r.y), w: round(r.width), h: round(r.height), r: round(r.right), b: round(r.bottom) };
      }),
    };
  });
}, selectors);

for (const item of data) {
  if (item.missing) {
    console.log(item.sel, "MISSING");
    continue;
  }
  console.log(item.sel, `(n=${item.count})`);
  for (const b of item.boxes) console.log(`   x=${b.x} y=${b.y} w=${b.w} h=${b.h} r=${b.r} b=${b.b}`);
}
await browser.close();
