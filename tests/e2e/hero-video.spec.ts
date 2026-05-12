import { test, expect, type TestInfo } from "@playwright/test";

/**
 * Hero `<PingPongVideo />` contract:
 *   - default: video plays (forward then reverse, but a basic "is it
 *     advancing" check is enough here — the swap behaviour is unit-test
 *     territory and would require ~10s of wall-clock per test).
 *   - `prefers-reduced-motion: reduce`: video stays paused at frame 0.
 *
 * Gated to one Chromium + one WebKit project (same pattern as the theme
 * switcher spec) — the contract is media-query-driven, not viewport-
 * driven.
 */

// Tightened from `section.dark video` so the selector only matches the
// decorative hero background video — guards against any future
// decorative video being added under a `.dark` section.
const HERO_VIDEO = 'section.dark video[aria-hidden="true"]';
const TARGET_PROJECTS = new Set(["mobile-iphone", "mobile-safari"]);

function skipIfNotTargetProject(testInfo: TestInfo) {
  test.skip(
    !TARGET_PROJECTS.has(testInfo.project.name),
    `media-query driven — runs on ${[...TARGET_PROJECTS].join(" / ")} only`,
  );
}

test.describe("hero video ping-pong", () => {
  test("plays when reduced motion is OFF", async ({ page }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");

    const video = page.locator(HERO_VIDEO);
    await expect(video).toBeAttached();

    // Wait for currentTime to advance past 0. preload="metadata" means
    // the buffer fills only after .play() is called, so the first frame
    // can take a moment to land.
    await expect
      .poll(
        async () => video.evaluate((v: HTMLVideoElement) => v.currentTime),
        { timeout: 5000 },
      )
      .toBeGreaterThan(0);

    // And then advances some more (sanity check that playback isn't
    // immediately paused).
    const first = await video.evaluate((v: HTMLVideoElement) => v.currentTime);
    await page.waitForTimeout(500);
    const second = await video.evaluate((v: HTMLVideoElement) => v.currentTime);
    expect(second).toBeGreaterThan(first);
  });

  test("stays paused when reduced motion is ON", async ({ page }, testInfo) => {
    skipIfNotTargetProject(testInfo);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const video = page.locator(HERO_VIDEO);
    await expect(video).toBeAttached();

    // Allow the effect + any first-frame decode to settle.
    await page.waitForTimeout(600);

    // Two assertions on the reduced-motion contract:
    //   1. `currentTime` is near 0 — the video is parked at the first
    //      frame, not somewhere mid-stream. `currentTime` can briefly
    //      be a tiny non-zero (decoder warmup), so we allow up to 0.2s.
    //   2. `currentTime` is stable — playback didn't run briefly and
    //      then pause at a non-zero spot. Math.abs() so a reverse-
    //      direction seek (e.g. if the rAF loop fires despite reduced
    //      motion) also trips the assertion rather than passing as a
    //      "large negative is less than 0.2".
    const first = await video.evaluate((v: HTMLVideoElement) => v.currentTime);
    await page.waitForTimeout(800);
    const second = await video.evaluate((v: HTMLVideoElement) => v.currentTime);

    expect(first).toBeLessThan(0.2);
    expect(second).toBeLessThan(0.2);
    expect(Math.abs(second - first)).toBeLessThan(0.2);
    expect(
      await video.evaluate((v: HTMLVideoElement) => v.paused),
    ).toBe(true);
  });
});
