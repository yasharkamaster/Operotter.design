import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const url = process.env.CAPTURE_URL || "http://127.0.0.1:1420";
const out = process.argv[2] || "artifacts/current.png";
const width = Number(process.argv[3] || 1107);
const height = Number(process.argv[4] || 703);
const browserPath = "C:/Program Files/Google/Chrome/Application/chrome.exe";

fs.mkdirSync(path.dirname(out), { recursive: true });

for (let i = 0; i < 30; i += 1) {
  try {
    const response = await fetch(url);
    if (response.ok) break;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
}

const browser = await chromium.launch({
  executablePath: browserPath,
  headless: true,
  args: ["--force-color-profile=srgb", "--disable-lcd-text", "--font-render-hinting=none"],
});
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const errors = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("pageerror", (error) => errors.push(error.message));
await page.goto(url, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(450);
await page.screenshot({ path: out });
console.log(JSON.stringify({ out, width, height, errors }, null, 2));
await browser.close();
