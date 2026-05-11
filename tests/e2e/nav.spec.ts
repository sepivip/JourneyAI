import { test } from "@playwright/test";

/**
 * Navigation drawer + hamburger behaviour.
 *
 * Pending Phase 3 (layout & shell — BAT-650). The hamburger and primary
 * nav don't exist yet, so the assertions documented in
 * `docs/plan.md#task-9b4-navigation-spec` are placeholders for now.
 *
 * When Phase 3 lands: unskip and implement
 *   - hamburger visible < md, hidden >= md
 *   - primary nav hidden < md, visible >= md
 *   - drawer opens, closes on link click, navigates to target route
 */
test.skip("nav drawer behaviour — pending Phase 3 layout (BAT-650)", () => {
  // Intentionally empty. See docs/plan.md task 9b.4.
});
