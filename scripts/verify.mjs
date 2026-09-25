import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { portfolio as p } from "../src/data/portfolio.js";
const require = createRequire(new URL("../.qa/package.json", import.meta.url));
const { chromium } = require("playwright-core");
await mkdir(".qa/screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--disable-webgl"],
});
const report = { widths: [], checks: [], errors: [], warnings: [] };
try {
  for (const width of [1440, 1024, 768, 430, 375]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => report.errors.push(`${width}: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") report.errors.push(`${width}: ${m.text()}`);
      if (m.type() === "warning") report.warnings.push(`${width}: ${m.text()}`);
    });
    const requests = [];
    page.on("request", (r) => requests.push(r.url()));
    await page.goto(process.env.PORTFOLIO_URL || "http://127.0.0.1:5173/", {
      waitUntil: "networkidle",
    });
    await page.locator("h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `.qa/screenshots/hero-${width}.png`,
      animations: "disabled",
    });
    for (const id of ["work", "stack", "journey", "contact"])
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({
      path: `.qa/screenshots/full-${width}.png`,
      fullPage: true,
      animations: "disabled",
    });
    const result = await page.evaluate(() => ({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth,
      images: Array.from(document.images).map((i) => ({
        src: i.getAttribute("src"),
        loaded: i.complete && i.naturalWidth > 0,
      })),
      emptyLinks: document.querySelectorAll('a[href="#"]').length,
      h1s: document.querySelectorAll("h1").length,
      brokenAnchors: Array.from(document.querySelectorAll('a[href^="#"]'))
        .filter(
          (a) => !document.getElementById(a.getAttribute("href").slice(1)),
        )
        .map((a) => a.getAttribute("href")),
      overflowing: Array.from(document.querySelectorAll("main *"))
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return (
            r.width &&
            r.right > innerWidth + 1 &&
            getComputedStyle(e).position !== "absolute" &&
            !e.closest(".technology-track")
          );
        })
        .map((e) => ({ tag: e.tagName, class: e.className }))
        .slice(0, 10),
    }));
    result.width = width;
    report.widths.push(result);
    assert.equal(result.document, width, `Horizontal overflow at ${width}`);
    assert.equal(result.h1s, 1);
    assert.equal(result.emptyLinks, 0);
    assert.equal(result.brokenAnchors.length, 0);
    assert(
      result.images.every((i) => i.loaded),
      `Images must load at ${width}`,
    );
    if (width <= 768)
      assert(
        !requests.some((url) => /NeuralDataOrb/.test(url)),
        "Mobile must not load animated sphere",
      );
    const cv = page.getByRole("button", { name: "CV coming soon" });
    assert((await cv.count()) >= 2);
    for (let i = 0; i < (await cv.count()); i++)
      assert(await cv.nth(i).isDisabled());
    assert.equal(
      await page.locator('.project-links [aria-disabled="true"]').count(),
      p.projects.filter((x) => !x.demo).length,
    );
    for (const href of [
      p.github,
      p.linkedin,
      p.whatsapp,
      `mailto:${p.email}`,
      ...p.projects.map((x) => x.github),
    ])
      assert(
        (await page.locator(`a[href="${href}"]`).count()) > 0,
        `Missing contact/repository ${href}`,
      );
    if (width <= 768) {
      const menu = page.locator(".menu-toggle");
      await menu.click();
      assert.equal(await menu.getAttribute("aria-expanded"), "true");
      await page.keyboard.press("Escape");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      assert(await menu.evaluate((e) => e === document.activeElement));
      await menu.click();
      await page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: "Stack", exact: true })
        .click();
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      const skill = page
        .locator(".skill-accordion")
        .filter({ hasText: "Back-end" });
      await skill.locator("summary").click();
      assert(
        await skill.locator("li").filter({ hasText: "Django" }).isVisible(),
      );
    } else {
      const tab = page.getByRole("tab", { name: "Front-end", exact: true });
      await tab.focus();
      await page.keyboard.press("ArrowRight");
      assert.equal(
        await page
          .getByRole("tab", { name: "Back-end", exact: true })
          .getAttribute("aria-selected"),
        "true",
      );
      await page
        .getByRole("tabpanel")
        .getByText("Django", { exact: true })
        .waitFor();
    }
    const details = page.locator(".case-featured .case-details");
    await details.locator("summary").focus();
    await page.keyboard.press("Enter");
    assert(await details.locator("table").isVisible());
    assert(
      await details
        .getByText("Protection against unsafe UPDATE and DELETE queries")
        .isVisible(),
    );
    await details.locator("summary").click();
    const form = page.locator(".contact-form-details");
    await form.locator("summary").click();
    await form.getByLabel("Your name").fill("Portfolio verification");
    await form.getByLabel("Your email").fill("invalid");
    await form
      .getByLabel("Your message")
      .fill("A local form validation check.");
    assert.equal(
      await form.locator("form").evaluate((e) => e.checkValidity()),
      false,
    );
    await form.getByLabel("Your email").fill("test@example.com");
    assert.equal(
      await form.locator("form").evaluate((e) => e.checkValidity()),
      true,
    );
    await form.locator("summary").click();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    console.log(
      `PASS ${width}px: assets, no overflow, navigation, skills, case study, links, disabled states, form validation`,
    );
    await context.close();
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(process.env.PORTFOLIO_URL || "http://127.0.0.1:5173/", {
    waitUntil: "networkidle",
  });
  assert.equal(
    await page
      .locator("html")
      .evaluate((e) => getComputedStyle(e).scrollBehavior),
    "auto",
  );
  assert.equal(
    await page
      .locator(".technology-track")
      .evaluate((e) => getComputedStyle(e).animationName),
    "none",
  );
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.textContent),
    "Skip to content",
  );
  await page.screenshot({ path: ".qa/screenshots/reduced-motion-1440.png" });
  await context.close();
  const fallback = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const fp = await fallback.newPage();
  await fp.route("**/*NeuralDataOrb*", (route) => route.abort());
  await fp.goto(process.env.PORTFOLIO_URL || "http://127.0.0.1:5173/", {
    waitUntil: "networkidle",
  });
  assert(
    await fp.locator("h1").isVisible(),
    "Page survives an unavailable enhancement chunk",
  );
  assert(
    await fp.locator(".orb-fallback").isVisible(),
    "Static orb remains when the enhancement fails",
  );
  report.checks.push(
    "All five widths work without WebGL. Reduced-motion CSS and skip link verified.",
  );
  await fallback.close();
} finally {
  await writeFile(".qa/report.json", JSON.stringify(report, null, 2));
  await browser.close();
}
assert.equal(report.errors.length, 0, JSON.stringify(report.errors));
assert.equal(report.warnings.length, 0, JSON.stringify(report.warnings));
console.log("All verification checks passed.");
