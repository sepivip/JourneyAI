import { test, expect, type TestInfo } from "@playwright/test";

/**
 * Hero `<video>` contract (BAT-691 — native loop):
 *   - default: video plays forward at native rate; `loop` restarts on end.
 *   - `prefers-reduced-motion: reduce`: video ALSO plays. The brand-
 *     voltage product decision is to show the video to every visitor;
 *     `prefers-reduced-motion` is deliberately not honored (BAT-689).
 *     Test locks that intent so a future "respect the preference" change
 *     can't land silently.
 *
 * Gated to one Chromium + one WebKit project (same pattern as the theme
 * switcher spec).
 */

const HERO_VIDEO = 'section.dark video[aria-hidden="true"]';
const TARGET_PROJECTS = new Set(["mobile-iphone", "mobile-safari"]);

function skipIfNotTargetProject(testInfo: TestInfo) {
  test.skip(
    !TARGET_PROJECTS.has(testInfo.project.name),
    `runs on ${[...TARGET_PROJECTS].join(" / ")} only`,
  );
}

async function assertVideoIsAdvancing(page: import("@playwright/test").Page) {
  const video = page.locator(HERO_VIDEO);
  await expect(video).toBeAttached();

  // Wait for currentTime to advance past 0 — first-play buffer warmup
  // can take a moment to land.
  await expect
    .poll(
      async () => video.evaluate((v: HTMLVideoElement) => v.currentTime),
      { timeout: 5000 },
    )
    .toBeGreaterThan(0);

  const first = await video.evaluate((v: HTMLVideoElement) => v.currentTime);
  await page.waitForTimeout(500);
  const second = await video.evaluate((v: HTMLVideoElement) => v.currentTime);
  expect(second).toBeGreaterThan(first);
}

test.describe("hero video", () => {
  test("plays when reduced motion is OFF", async ({ page }, testInfo) => {
    skipIfNotTargetProject(testInfo);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await assertVideoIsAdvancing(page);
  });

  test("plays even when reduced motion is ON (BAT-689 product decision)", async ({
    page,
  }, testInfo) => {
    skipIfNotTargetProject(testInfo);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await assertVideoIsAdvancing(page);
  });
});
