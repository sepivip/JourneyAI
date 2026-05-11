import { test } from "@playwright/test";

/**
 * Enquiry form submission, validation, and honeypot.
 *
 * Pending Phase 8 (contact + form — BAT-655). The `/contact` route and
 * server action don't exist yet, so the assertions documented in
 * `docs/plan.md#task-9b5-enquiry-form-spec` are placeholders for now.
 *
 * When Phase 8 lands: unskip and implement
 *   - valid submission shows confirmation
 *   - empty submit surfaces aria-invalid errors
 *   - honeypot field drops submission silently (same UI, no email sent)
 *
 * `playwright.config.ts` already exports `PLAYWRIGHT_TEST=1` to the
 * dev server so the email side-effect will no-op under tests.
 */
test.skip("enquiry form — pending Phase 8 contact page (BAT-655)", () => {
  // Intentionally empty. See docs/plan.md task 9b.5.
});
