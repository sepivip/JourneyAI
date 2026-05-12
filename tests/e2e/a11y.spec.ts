import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * axe-core WCAG 2.1 AA audit. Zero-violations gate.
 *
 * Scope (Phase 9b scaffold): only routes that exist today. Pages added in
 * Phases 3-8 extend this list as they ship — each new page MUST pass the
 * same audit on entry, not deferred.
 */
const PAGES = [
  "/",
  "/about",
  "/who-i-work-with",
  "/services",
  "/services/crm-audit-sprint",
  "/services/reactivation-strategy-build",
  "/services/crm-strategy-workshop",
  "/services/fractional-crm-advisor",
  "/contact",
] as const;

for (const path of PAGES) {
  test(`a11y: ${path}`, async ({ page }) => {
    await page.goto(path);
    // `load` for consistency with responsive.spec.ts — Next.js prod
    // never reaches `networkidle` within the test window.
    await page.waitForLoadState("load");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}
