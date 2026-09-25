import { createRequire } from "node:module";
import { writeFile } from "node:fs/promises";
const require = createRequire(new URL("../.qa/package.json", import.meta.url));
const { chromium } = require("playwright-core");
const { default: AxeBuilder } = require("@axe-core/playwright");
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const report = [];
try {
  for (const width of [1440, 375]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(process.env.PORTFOLIO_URL || "http://127.0.0.1:5173/", {
      waitUntil: "networkidle",
    });
    for (const id of ["work", "stack", "journey", "contact", "about"]) {
      await page.locator(`.site-footer a[href="#${id}"]`).first().click();
      await page.waitForFunction(
        (id) =>
          document
            .querySelector(`.floating-nav a[href="#${id}"]`)
            ?.getAttribute("aria-current") === "location",
        id,
      );
    }
    for (const id of ["work", "stack", "contact"])
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.locator(".case-featured .case-details summary").click();
    await page.locator(".contact-form-details summary").click();
    if (width === 375)
      await page.locator(".skill-accordion summary").first().click();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    const violations = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    }));
    report.push({ width, violations });
    console.log(JSON.stringify({ width, violations }));
    await context.close();
  }
} finally {
  await writeFile(".qa/accessibility.json", JSON.stringify(report, null, 2));
  await browser.close();
}
if (report.some((r) => r.violations.length)) process.exitCode = 1;
