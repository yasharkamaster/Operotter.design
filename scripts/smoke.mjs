import { chromium } from "playwright-core";

const url = process.env.CAPTURE_URL || "http://127.0.0.1:1437";
const browserPath = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const browser = await chromium.launch({
  executablePath: browserPath,
  headless: true,
  args: ["--force-color-profile=srgb", "--disable-lcd-text", "--font-render-hinting=none"],
});
const page = await browser.newPage({ viewport: { width: 1107, height: 703 }, deviceScaleFactor: 1 });
const errors = [];
const failed = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
page.on("response", (res) => {
  if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
});
page.on("requestfailed", (req) => failed.push(`FAILED ${req.url()} ${req.failure()?.errorText}`));

const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`);
};
const text = async (sel) => (await page.locator(sel).first().textContent().catch(() => ""))?.trim() ?? "";

await page.goto(url, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);

// 1. Initial state
check("initial label", (await text(".gen-label")).includes("Generating: multi agent screen"), await text(".gen-label"));
check("initial task steps", (await text(".task-steps-left")).includes("2 steps left"), await text(".task-steps-left"));
check("initial active step", (await text(".task-step.active .task-step-label")) === "Updating canvas", await text(".task-step.active .task-step-label"));
check("favicon linked", (await page.locator('link[rel="icon"]').count()) === 1);

// 2. Pages: switch to billing and back
await page.locator('.page-list [role="option"]', { hasText: "billing" }).first().click();
check("page switch updates label", (await text(".gen-label")).includes("billing screen"), await text(".gen-label"));
await page.locator('.page-list [role="option"]', { hasText: "agentic chat" }).first().click();
check("page switch back", (await text(".gen-label")).includes("multi agent screen"), await text(".gen-label"));

// 3. Sidebar segments
await page.locator('.left-segments [role="tab"]', { hasText: "Assets" }).first().click();
check("sidebar segments", (await page.locator('.left-segments [role="tab"][aria-selected="true"]').first().textContent())?.trim() === "Assets");
await page.locator('.left-segments [role="tab"]', { hasText: "Pages" }).first().click();

// 4. Layer selection + collapse
const layerItem = page.locator('.layer-tree [role="treeitem"]').nth(2);
await layerItem.click({ position: { x: 30, y: 8 } });
check("layer select", (await page.locator(".layer-tree .selected, .layer-tree [aria-selected='true']").count()) > 0, `selected=${await page.locator(".layer-tree .selected, .layer-tree [aria-selected='true']").count()}`);
await page.keyboard.press("Escape");

// 5. Tools: click + keyboard shortcut
await page.locator('.tool-button[aria-label="Frame"]').click();
check("tool click active", (await page.locator(".tool-button.active").first().getAttribute("aria-label")) === "Frame", (await page.locator(".tool-button.active").first().getAttribute("aria-label")) ?? "");
await page.keyboard.press("t");
check("tool shortcut T", (await page.locator(".tool-button.active").first().getAttribute("aria-label")) === "Text", (await page.locator(".tool-button.active").first().getAttribute("aria-label")) ?? "");
await page.keyboard.press("v");
check("tool shortcut V", (await page.locator(".tool-button.active").first().getAttribute("aria-label")) === "Move", (await page.locator(".tool-button.active").first().getAttribute("aria-label")) ?? "");

// 6. Zoom menu
await page.locator(".zoom-trigger").click();
await page.waitForTimeout(120);
const zoomVisible = await page.locator(".zoom-menu").isVisible().catch(() => false);
check("zoom menu opens", zoomVisible);
if (zoomVisible) {
  const options = await page.locator(".zoom-menu [role='option']").allTextContents();
  const target = options.find((o) => !o.includes("48")) ?? options[0];
  await page.locator(".zoom-menu [role='option']", { hasText: target }).first().click();
  await page.waitForTimeout(150);
  const zt = await text(".zoom-trigger");
  check("zoom selection applies", zt.includes(target.trim()), `picked "${target.trim()}" -> "${zt}"`);
  await page.locator(".zoom-trigger").click();
  await page.waitForTimeout(100);
  await page.locator(".zoom-menu [role='option']", { hasText: "48%" }).first().click().catch(() => {});
  await page.waitForTimeout(120);
  check("zoom back to 48%", (await text(".zoom-trigger")).includes("48%"), await text(".zoom-trigger"));
}

// 7. Right panel tabs
await page.locator('.agent-tabbar [role="tab"]', { hasText: "Style" }).first().click();
check("right tab Style", (await page.locator('.agent-tabbar [role="tab"][aria-selected="true"]').first().textContent())?.trim() === "Style", `panel html ${(await page.locator(".right-panel").innerText()).length} chars`);
await page.locator('.agent-tabbar [role="tab"]', { hasText: "Motion" }).first().click();
check("right tab Motion", (await page.locator('.agent-tabbar [role="tab"][aria-selected="true"]').first().textContent())?.trim() === "Motion");
await page.locator('.agent-tabbar [role="tab"]', { hasText: "Agent" }).first().click();
check("right tab Agent back", (await page.locator('.agent-tabbar [role="tab"][aria-selected="true"]').first().textContent())?.trim() === "Agent");

// 8. Task collapse / expand
await page.locator(".task-collapse").click();
check("task collapse", (await page.locator(".task-card.collapsed").count()) === 1 && (await page.locator(".task-steps").count()) === 0);
await page.locator(".task-collapse").click();
check("task expand", (await page.locator(".task-card.collapsed").count()) === 0 && (await page.locator(".task-step").count()) >= 3);

// 9. Prompt submit and run to completion
const bubblesBefore = await page.locator(".assistant-bubble").count();
const userBefore = await page.locator(".prompt-bubble").count();
await page.locator(".composer textarea").fill("Add a billing settings page");
await page.locator(".composer textarea").press("Enter");
await page.waitForTimeout(300);
check("prompt bubble added", (await page.locator(".prompt-bubble").count()) === userBefore + 1, (await page.locator(".prompt-bubble").last().textContent()) ?? "");
check("run restarts", (await text(".task-steps-left")).startsWith("4 steps left"), await text(".task-steps-left"));
await page.waitForTimeout(4800);
check("run completes", (await text(".task-steps-left")) === "All steps complete", await text(".task-steps-left"));
check("assistant reply added", (await page.locator(".assistant-bubble").count()) === bubblesBefore + 1, (await page.locator(".assistant-bubble").last().textContent())?.slice(0, 80) ?? "");

// 10. Model picker
await page.locator(".model-trigger").click();
const modelOpen = await page.locator(".model-menu").isVisible().catch(() => false);
check("model menu opens", modelOpen);
if (modelOpen) {
  await page.locator(".model-menu button", { hasText: "Sonnet 5" }).first().click();
  check("model changes", (await text(".model-trigger")).includes("Sonnet 5"), await text(".model-trigger"));
}

// 11. Share modal
await page.getByRole("button", { name: "Share", exact: true }).first().click();
await page.waitForTimeout(150);
check("share modal opens", (await page.locator(".modal-card h2").textContent().catch(() => ""))?.includes("Share this project"));
await page.keyboard.press("Escape");
await page.waitForTimeout(150);
check("share modal closes with Esc", (await page.locator(".modal-card").count()) === 0);

// 12. PR modal
await page.getByRole("button", { name: /Create PR/i }).first().click();
await page.waitForTimeout(150);
check("pr modal opens", (await page.locator(".modal-card h2").textContent().catch(() => ""))?.includes("Ship v2-agent changes"));
await page.getByRole("button", { name: /Create pull request/i }).click();
await page.waitForTimeout(150);
check("pr created state", (await page.locator(".pr-created").count()) === 1, await text(".pr-created"));
await page.locator(".modal-close").click();
await page.waitForTimeout(120);
check("pr modal closes", (await page.locator(".modal-card").count()) === 0);

// 13. Workspace tabs
await page.locator('.workspace-tabs button, .workspace-tabs [role="tab"]', { hasText: "vibl.me" }).first().click().catch(async () => {
  await page.locator(".workspace-tabs").getByText("vibl.me").first().click();
});
await page.waitForTimeout(150);
check("workspace tab switches", (await page.locator(".workspace-tab.active, .workspace-tabs .active").first().textContent().catch(() => ""))?.includes("vibl.me"), await page.locator(".workspace-tab.active, .workspace-tabs .active").first().textContent().catch(() => ""));

console.log("\nconsole errors:", JSON.stringify(errors, null, 1));
console.log("failed requests:", JSON.stringify(failed, null, 1));
const failedChecks = results.filter((r) => !r.ok);
console.log(`\n${results.length - failedChecks.length}/${results.length} checks passed`);
await browser.close();
process.exit(failedChecks.length || errors.length || failed.length ? 1 : 0);
