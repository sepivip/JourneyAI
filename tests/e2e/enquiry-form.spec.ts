import { test, expect } from "@playwright/test";

/**
 * Enquiry form submission, validation, and honeypot.
 *
 * The form's email side-effect is suppressed in tests via the
 * `PLAYWRIGHT_TEST=1` env var that `playwright.config.ts` injects into
 * `webServer.env`. `lib/email.ts` short-circuits at the top of
 * `sendEnquiry()` when that flag is set, so the server action runs end
 * to end (parse → drop-or-send branch → return) but never hits Resend.
 *
 * Three scenarios:
 *   1. Happy path: all required fields filled, confirmation appears.
 *   2. Validation: empty submit surfaces `aria-invalid` on the first
 *      required field (and the form does NOT navigate or confirm).
 *   3. Honeypot: bot-style submission (`website` field filled). The
 *      server action returns `ok` regardless so a bot can't distinguish
 *      a drop from a real submit — the assertion is that the same
 *      confirmation message renders.
 */
test.describe("enquiry form", () => {
  test("submits with valid data and shows confirmation", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Your name").fill("Ana Beridze");
    await page.getByLabel("Company").fill("TBC Bank");
    await page.getByLabel(/industry/i).fill("Fintech");
    await page.getByLabel("Your role").fill("Head of CRM");
    await page.getByLabel(/reach you/i).fill("ana@tbcbank.ge");
    await page
      .getByLabel(/biggest CRM/i)
      .fill(
        "Reactivation is flat. Push CTRs dropped 40% last quarter. Tried generic win-back, no movement.",
      );
    await page.getByLabel(/Which service/i).selectOption("CRM Audit Sprint");
    await page.getByRole("button", { name: /send my enquiry/i }).click();
    await expect(page.getByText(/thank you/i)).toBeVisible({ timeout: 10_000 });
  });

  test("shows validation errors when required fields empty", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /send my enquiry/i }).click();
    // react-hook-form + zodResolver marks invalid fields with
    // `aria-invalid="true"`. We don't assert WHICH field — just that at
    // least one shows the invalid state, which is enough to prove
    // client-side validation engaged before the action ran.
    const firstError = page.locator("[aria-invalid='true']").first();
    await expect(firstError).toBeVisible();
    // And the confirmation must NOT be rendered.
    await expect(page.getByText(/thank you — I have received your message/i)).toBeHidden();
  });

  test("honeypot drops submission silently", async ({ page }) => {
    await page.goto("/contact");
    // Bots fill the honeypot. Real users never see it; reveal it via the
    // DOM the way the Phase 8 plan describes: remove the `hidden` class
    // on the input so Playwright can interact with it.
    await page.evaluate(() => {
      const hp = document.querySelector("input[name='website']") as HTMLInputElement | null;
      if (hp) hp.classList.remove("hidden");
    });
    await page.getByLabel("Your name").fill("Spam Bot");
    await page.getByLabel("Company").fill("Spam Co");
    await page.getByLabel(/industry/i).fill("Spam");
    await page.getByLabel("Your role").fill("Spammer");
    await page.getByLabel(/reach you/i).fill("spam@spam.com");
    await page.getByLabel(/biggest CRM/i).fill("buy our seo services we are spam ok yes");
    await page.getByLabel(/Which service/i).selectOption("Not sure yet");
    await page.locator("input[name='website']").fill("http://bot.example");
    await page.getByRole("button", { name: /send my enquiry/i }).click();
    // Same confirmation as a real submit. We can't observe "email not
    // sent" from the client, but the user-facing flow is identical.
    await expect(page.getByText(/thank you/i)).toBeVisible({ timeout: 10_000 });
  });
});
