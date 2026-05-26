import { defineConfig, devices } from "@playwright/test";

/**
 * Phase 9b infrastructure scaffold.
 *
 * Five device projects matching the plan (`docs/plan.md#phase-9b`):
 *   - mobile-iphone   (iPhone 13, Chromium)
 *   - tablet-ipad     (iPad gen 7, Chromium)
 *   - desktop-1280    (Chromium @ 1280x800)
 *   - desktop-1920    (Chromium @ 1920x1080)
 *   - mobile-safari   (iPhone 13, WebKit) — canonical iOS Safari target
 *
 * The page-by-page suites land alongside their respective pages
 * (Phases 3-8). Today only `/` exists, so the responsive + a11y
 * specs run against the placeholder only.
 *
 * Targeting a remote URL: set `PLAYWRIGHT_BASE_URL` to that URL.
 * When set, we skip the local `webServer` block entirely and run tests
 * directly against the given base URL (e.g. a Railway preview).
 */
const remoteBaseUrl = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = remoteBaseUrl ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  // Spawn a local Next.js server only when running against localhost.
  // `next start` defaults to port 3000, so we don't pass an explicit port
  // (pnpm wouldn't forward `-p` to the underlying script without `--`).
  webServer: remoteBaseUrl
    ? undefined
    : {
        // `next dev` for tests — faster startup than `next build &&
        // serve out/`, and the route shapes are identical (with
        // `trailingSlash: true`, `/about` redirects to `/about/`
        // either way; Playwright follows it transparently). The
        // GitHub Actions deploy workflow exercises the actual
        // `next build` + `out/` separately.
        command: "pnpm dev",
        url: baseURL,
        reuseExistingServer: false,
        timeout: 180_000,
        env: {
          // Synthetic Web3Forms key so the form renders in its
          // "submit-enabled" state during tests. The actual POST is
          // intercepted by `page.route(...)` in the spec, so this key
          // is never sent over the network.
          NEXT_PUBLIC_WEB3FORMS_KEY: "test-key-not-real",
        },
      },
  // Engine assignment is deliberate. `iPhone 13` and `iPad (gen 7)` device
  // descriptors default to WebKit via their `defaultBrowserType`, so we
  // explicitly force Chromium on `mobile-iphone` and `tablet-ipad` (their
  // viewport/user-agent/touch settings are still the iOS device shape —
  // we just run them under the Chromium engine). `mobile-safari` is the
  // canonical iPhone+WebKit run.
  projects: [
    {
      name: "mobile-iphone",
      use: { ...devices["iPhone 13"], browserName: "chromium" },
    },
    {
      name: "tablet-ipad",
      use: { ...devices["iPad (gen 7)"], browserName: "chromium" },
    },
    {
      name: "desktop-1280",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
    {
      name: "desktop-1920",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1920, height: 1080 } },
    },
    { name: "mobile-safari", use: { ...devices["iPhone 13"], browserName: "webkit" } },
  ],
});
