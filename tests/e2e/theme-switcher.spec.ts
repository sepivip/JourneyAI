import { test, expect, type TestInfo } from "@playwright/test";

import { THEME_STORAGE_KEY } from "@/lib/themes";

/**
 * Theme switcher contract:
 *   - hidden on plain "/" (no `?themes`)
 *   - visible on "/?themes"
 *   - clicking Miro flips `<html>` class + bg color
 *   - selection persists across reload via localStorage
 *   - storage-write failure does not desync the cache from the DOM
 *
 * Viewport-independent — each test guards with `skipIfNotTargetProject` so
 * the suite only runs once even though playwright.config.ts configures 5
 * projects.
 *
 * Also assumes `NEXT_PUBLIC_SHOW_THEME_SWITCHER` is unset / not `"1"`.
 * Preview environments that opt-in via that env var skip the "hidden on /"
 * assertion.
 */

const SWITCHER = '[aria-label="Theme switcher"]';
const SWITCHER_PROJECT = "mobile-iphone";
const SWITCHER_ALWAYS_ON = process.env.NEXT_PUBLIC_SHOW_THEME_SWITCHER === "1";

function skipIfNotTargetProject(testInfo: TestInfo) {
  test.skip(
    testInfo.project.name !== SWITCHER_PROJECT,
    `viewport-independent — runs on ${SWITCHER_PROJECT} only`,
  );
}

test.describe("theme switcher", () => {
  // Each test runs in a fresh Playwright browser context with empty
  // localStorage by default, so no shared-state cleanup is needed.

  test("hidden by default, visible with ?themes", async ({ page }, testInfo) => {
    skipIfNotTargetProject(testInfo);
    test.skip(
      SWITCHER_ALWAYS_ON,
      "NEXT_PUBLIC_SHOW_THEME_SWITCHER=1 makes the widget visible everywhere",
    );

    await page.goto("/");
    await expect(page.locator(SWITCHER)).toHaveCount(0);

    await page.goto("/?themes");
    await expect(page.locator(SWITCHER)).toBeVisible();
  });

  test("default theme is clay; html carries theme-clay class", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.goto("/?themes");
    await expect(page.locator("html")).toHaveClass(/(^|\s)theme-clay(\s|$)/);
    await expect(page.locator(`${SWITCHER} button[aria-pressed="true"]`)).toHaveText(
      /Clay/,
    );
  });

  test("clicking Miro swaps html class and updates aria-pressed", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.goto("/?themes");

    // Snapshot Clay's computed styles so we can prove they actually changed
    // after the swap (not just the class name). This guards against the
    // class-toggle-but-tokens-missing regression.
    const before = await page.evaluate(() => ({
      bg: getComputedStyle(document.body).backgroundColor,
      radius: getComputedStyle(document.documentElement)
        .getPropertyValue("--radius")
        .trim(),
    }));

    await page.locator(`${SWITCHER} button`, { hasText: "Miro" }).click();

    await expect(page.locator("html")).toHaveClass(/(^|\s)theme-miro(\s|$)/);
    await expect(page.locator(`${SWITCHER} button[aria-pressed="true"]`)).toHaveText(
      /Miro/,
    );

    const after = await page.evaluate(() => ({
      bg: getComputedStyle(document.body).backgroundColor,
      radius: getComputedStyle(document.documentElement)
        .getPropertyValue("--radius")
        .trim(),
    }));
    // Clay → Miro changes both bg (warm cream → pure white) and radius
    // (1.5rem → 0.75rem). Asserting both proves the `:root.theme-miro`
    // block resolved, not just that the class flipped.
    expect(after.bg).not.toEqual(before.bg);
    expect(after.radius).not.toEqual(before.radius);

    const stored = await page.evaluate(
      (key) => localStorage.getItem(key),
      THEME_STORAGE_KEY,
    );
    expect(stored).toBe("miro");
  });

  test("theme persists across reload via localStorage", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.goto("/?themes");
    await page.locator(`${SWITCHER} button`, { hasText: "Miro" }).click();
    await expect(page.locator("html")).toHaveClass(/(^|\s)theme-miro(\s|$)/);

    await page.reload();

    // No flash of the default theme — the pre-paint script in <head>
    // runs blocking before first paint, so the class is already set when
    // CSS resolves.
    await expect(page.locator("html")).toHaveClass(/(^|\s)theme-miro(\s|$)/);
    await expect(page.locator(`${SWITCHER} button[aria-pressed="true"]`)).toHaveText(
      /Miro/,
    );
  });

  test("storage-write failure does not desync state from DOM", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.addInitScript((storageKey: string) => {
      // Simulate a hardened browser where setItem throws (Safari private
      // mode for >5MB writes is the canonical real-world case). The store
      // should fall back to its in-memory cache and keep the snapshot in
      // sync with the applied <html> class.
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key: string, value: string) {
        if (key === storageKey) {
          throw new Error("simulated storage failure");
        }
        return original.call(this, key, value);
      };
    }, THEME_STORAGE_KEY);

    await page.goto("/?themes");
    await page.locator(`${SWITCHER} button`, { hasText: "Miro" }).click();

    // DOM updated despite the write throwing.
    await expect(page.locator("html")).toHaveClass(/(^|\s)theme-miro(\s|$)/);
    // Snapshot (driven by `useSyncExternalStore`) follows the DOM, not the
    // failed write — the active button reflects the applied theme.
    await expect(page.locator(`${SWITCHER} button[aria-pressed="true"]`)).toHaveText(
      /Miro/,
    );
  });
});
