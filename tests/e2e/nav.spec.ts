import { test, expect, type TestInfo } from "@playwright/test";

/**
 * Mobile navigation drawer contract:
 *   - Hamburger visible <md, hidden >=md (and vice versa for desktop nav).
 *   - Opening the drawer fills the viewport (regression guard against
 *     the `backdrop-filter` containing-block bug that previously made the
 *     drawer 64 px tall).
 *   - Closing paths (backdrop click, Escape, link click) restore body
 *     scroll-lock.
 *   - Resizing to `md+` while open auto-closes the drawer and restores
 *     body scroll-lock — guards the regression where the drawer's hidden
 *     state would otherwise leave `body.style.overflow = hidden` orphaned.
 *
 * Gated to one Chromium + one WebKit project (same pattern as
 * theme-switcher.spec.ts). The drawer behaviour is viewport-driven, but
 * the breakpoint media-query handler is engine-sensitive (Safari < 14
 * still ships only the legacy listener API).
 */

const TARGET_PROJECTS = new Set(["mobile-iphone", "mobile-safari"]);
const HAMBURGER = 'button[aria-label="Open menu"]';
const DRAWER_PANEL = '[role="dialog"][aria-label="Site menu"]';
// The wrapper (parent of the dialog) carries the open/closed state via
// `aria-hidden` + `inert`. Asserting on this — rather than on the panel —
// avoids the false-positive where the panel is `translate-x-full` (off-screen
// per CSS transform) but still "visible" by Playwright's display/opacity check.
const DRAWER_WRAPPER = '[role="dialog"][aria-label="Site menu"] >> xpath=..';

function skipIfNotTargetProject(testInfo: TestInfo) {
  test.skip(
    !TARGET_PROJECTS.has(testInfo.project.name),
    `viewport / media-query driven — runs on ${[...TARGET_PROJECTS].join(" / ")} only`,
  );
}

test.describe("mobile nav drawer", () => {
  test("hamburger visible <md, hidden >=md", async ({ page }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.locator(HAMBURGER)).toBeVisible();

    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page.locator(HAMBURGER)).toBeHidden();
  });

  test("drawer covers viewport when open (regression: 64px-tall bug)", async ({
    page,
    viewport,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);
    expect(viewport).not.toBeNull();

    await page.goto("/");
    await page.locator(HAMBURGER).click();

    const panel = page.locator(DRAWER_PANEL);
    await expect(panel).toBeVisible();
    await expect(page.locator(DRAWER_WRAPPER)).toHaveAttribute("aria-hidden", "false");

    // The drawer panel must extend well past the 64 px header height —
    // the previous bug clipped it to the header's `backdrop-filter`
    // containing block, leaving only the close button visible. Asserting
    // >= 80% of viewport height locks the contract.
    const box = await panel.boundingBox();
    expect(box).not.toBeNull();
    const viewportHeight = viewport!.height;
    expect(box!.height).toBeGreaterThan(viewportHeight * 0.8);
  });

  test("backdrop click closes drawer and restores body scroll", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.goto("/");
    await page.locator(HAMBURGER).click();
    await expect(page.locator(DRAWER_WRAPPER)).toHaveAttribute("aria-hidden", "false");

    expect(
      await page.evaluate(() => document.body.style.overflow),
    ).toBe("hidden");

    // The panel is `w-full max-w-sm` (≤ 384 px) right-aligned in a viewport
    // ≤ 390 px wide, so the visible backdrop strip on the left is only a
    // few pixels — `page.mouse.click(x, y)` is unreliable, and a centered
    // `locator.click()` lands on the panel that covers the backdrop.
    // `dispatchEvent("click")` fires through the locator API (waits for
    // the element to be in DOM and respects actionability ordering)
    // without performing the hit test, which is the exact semantic we
    // want for an "did the backdrop's onClick handler fire" assertion.
    const backdrop = page.locator(DRAWER_WRAPPER).locator("> div").first();
    await backdrop.dispatchEvent("click");
    await expect(page.locator(DRAWER_WRAPPER)).toHaveAttribute("aria-hidden", "true");
    expect(
      await page.evaluate(() => document.body.style.overflow),
    ).not.toBe("hidden");
  });

  test("Escape closes drawer and restores body scroll", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.goto("/");
    await page.locator(HAMBURGER).click();
    await expect(page.locator(DRAWER_WRAPPER)).toHaveAttribute("aria-hidden", "false");

    await page.keyboard.press("Escape");
    await expect(page.locator(DRAWER_WRAPPER)).toHaveAttribute("aria-hidden", "true");
    expect(
      await page.evaluate(() => document.body.style.overflow),
    ).not.toBe("hidden");
  });

  test("nav link click closes drawer and restores body scroll", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.goto("/");
    await page.locator(HAMBURGER).click();
    await expect(page.locator(DRAWER_WRAPPER)).toHaveAttribute("aria-hidden", "false");

    // Tap "About" inside the drawer — exercises the link-click close path
    // (which also opts OUT of the focus-restore-to-trigger because the
    // user is navigating, not just dismissing).
    await page.locator(DRAWER_WRAPPER).getByRole("link", { name: /about/i }).click();

    // `trailingSlash: true` in next.config means /about → /about/; match
    // both shapes so the test is hosting-agnostic.
    await expect(page).toHaveURL(/\/about\/?$/);
    // After navigation, the wrapper unmounts and body overflow resets.
    expect(
      await page.evaluate(() => document.body.style.overflow),
    ).not.toBe("hidden");
  });

  test("resize to md+ while open auto-closes and restores body scroll", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.locator(HAMBURGER).click();
    await expect(page.locator(DRAWER_WRAPPER)).toHaveAttribute("aria-hidden", "false");
    expect(
      await page.evaluate(() => document.body.style.overflow),
    ).toBe("hidden");

    // Cross the md breakpoint (768 px). The breakpoint-change handler
    // force-closes the drawer; the body-scroll-lock effect cleans up
    // because `open` flipped to false.
    await page.setViewportSize({ width: 1024, height: 768 });

    await expect(page.locator(DRAWER_WRAPPER)).toHaveAttribute("aria-hidden", "true");
    expect(
      await page.evaluate(() => document.body.style.overflow),
    ).not.toBe("hidden");
  });
});
