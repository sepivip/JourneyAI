import { test, expect, type TestInfo } from "@playwright/test";

// Relative import (not the `@/...` alias) — keeps the test self-contained
// against any Playwright/Node path-resolver drift, even though the alias
// currently resolves through tsconfig.
import { THEME_STORAGE_KEY } from "../../lib/themes";

/**
 * Theme switcher contract:
 *   - hidden on plain "/" (no `?themes`)
 *   - visible on "/?themes"
 *   - clicking Miro flips `<html>` class + bg color
 *   - selection persists across reload via localStorage
 *   - storage-write failure does not desync the cache from the DOM
 *
 * Viewport-independent — each test guards with `skipIfNotTargetProject` and
 * runs only on one Chromium + one WebKit project. Browser-engine signals
 * worth covering: localStorage behaviour, classList timing, OKLCH color
 * parsing. Going to 2 of the 5 configured projects (instead of 5) keeps the
 * suite fast without losing engine coverage.
 */

const SWITCHER = '[aria-label="Theme switcher"]';
const SWITCHER_PROJECTS = new Set(["mobile-iphone", "mobile-safari"]);
const RUNNER_HAS_ALWAYS_ON = process.env.NEXT_PUBLIC_SHOW_THEME_SWITCHER === "1";
const RUNS_AGAINST_REMOTE = Boolean(process.env.PLAYWRIGHT_BASE_URL);

function skipIfNotTargetProject(testInfo: TestInfo) {
  test.skip(
    !SWITCHER_PROJECTS.has(testInfo.project.name),
    `viewport-independent — runs on ${[...SWITCHER_PROJECTS].join(" / ")} only`,
  );
}

test.describe("theme switcher", () => {
  // Each test runs in a fresh Playwright browser context with empty
  // localStorage by default, so no shared-state cleanup is needed.

  test("hidden by default, visible with ?themes", async ({ page }, testInfo) => {
    skipIfNotTargetProject(testInfo);
    // The visibility gate has TWO inputs: the URL `?themes` flag and the
    // build-time `NEXT_PUBLIC_SHOW_THEME_SWITCHER` env var. We can only
    // assert "hidden on /" when we know the server-under-test was built
    // with the env var unset:
    //   - local run: the runner's process.env IS the server's env, so
    //     reading NEXT_PUBLIC_SHOW_THEME_SWITCHER here is authoritative.
    //   - remote PLAYWRIGHT_BASE_URL: the runner has no insight into the
    //     remote build's env. Skip rather than risk a false negative.
    test.skip(
      RUNS_AGAINST_REMOTE,
      "remote base URL — runner cannot infer server's NEXT_PUBLIC_SHOW_THEME_SWITCHER",
    );
    test.skip(
      RUNNER_HAS_ALWAYS_ON,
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
