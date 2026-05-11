import { test } from "@playwright/test";

/**
 * Visual regression baselines via `expect(page).toHaveScreenshot()`.
 *
 * Baselines deferred to Phase 4+ (home — BAT-651, service detail —
 * BAT-653, contact — BAT-655). Generating snapshots against the current
 * placeholder would be churn — the screenshots would have to be
 * regenerated immediately when real pages land.
 *
 * When Phase 4 lands: unskip, then `pnpm test:visual:update` to
 * generate baselines and commit them.
 *
 * Heads-up: snapshots are OS-sensitive. If CI runs Linux later, the
 * Windows-generated baselines won't match — regenerate from the CI
 * environment (or Dockerise) before enabling visual tests in CI.
 */
test.skip("visual baselines — deferred to Phase 4+ when real pages exist", () => {
  // Intentionally empty. See docs/plan.md task 9b.7.
});
