import { test, expect } from "@playwright/test";

/**
 * Enquiry form submission, validation, and honeypot.
 *
 * Hosting target: static export → GitHub Pages. The form POSTs directly
 * to Web3Forms (`https://api.web3forms.com/submit`) from the browser; no
 * server action is involved. The test intercepts every request to that
 * endpoint and returns a synthetic success response so:
 *   - real network never leaves the test runner
 *   - no Web3Forms quota is consumed by CI
 *   - no email is sent during tests
 *
 * Three scenarios:
 *   1. Happy path: all required fields filled, mock returns success,
 *      confirmation appears.
 *   2. Validation: empty submit surfaces `aria-invalid` on the first
 *      required field (and the form does NOT navigate or confirm).
 *   3. Honeypot: bot-style submission (`website` field filled). The
 *      form drops it client-side BEFORE the Web3Forms POST — assertion
 *      verifies (a) the confirmation renders the same way as a real
 *      submit, and (b) the endpoint was NOT hit.
 */

const WEB3FORMS_PATTERN = "https://api.web3forms.com/submit";

test.describe("enquiry form", () => {
  test("submits with valid data and shows confirmation", async ({ page }) => {
    let postCount = 0;
    await page.route(WEB3FORMS_PATTERN, async (route) => {
      postCount += 1;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, message: "Email sent" }),
      });
    });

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
    await page.getByLabel(/Which service/i).selectOption("CRM Audit");
    await page.getByRole("button", { name: /send my enquiry/i }).click();
    await expect(page.getByText(/thank you/i)).toBeVisible({ timeout: 10_000 });
    expect(postCount).toBe(1);
  });

  test("shows validation errors when required fields empty", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /send my enquiry/i }).click();
    // react-hook-form + zodResolver marks invalid fields with
    // `aria-invalid="true"`. We don't assert WHICH field — just that at
    // least one shows the invalid state, which is enough to prove
    // client-side validation engaged before the submit could fire.
    const firstError = page.locator("[aria-invalid='true']").first();
    await expect(firstError).toBeVisible();
    // And the confirmation must NOT be rendered.
    await expect(page.getByText(/thank you — I have received your message/i)).toBeHidden();
  });

  test("honeypot drops submission silently — no network call", async ({ page }) => {
    let postCount = 0;
    await page.route(WEB3FORMS_PATTERN, async (route) => {
      postCount += 1;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true }),
      });
    });

    await page.goto("/contact");
    // Bots fill the honeypot. Real users never see it; reveal it via the
    // DOM by stripping the layers that hide it (`hidden` class, the
    // `aria-hidden` flag, and `tabIndex=-1`). With `.fill()` we still
    // need `force: true` below because the input has `aria-hidden`'s
    // `inert` cousin behaviour in some engines — but the form's
    // *behaviour* (honeypot detection) doesn't depend on any of that.
    await page.evaluate(() => {
      const hp = document.querySelector("input[name='website']") as HTMLInputElement | null;
      if (hp) {
        hp.classList.remove("hidden");
        hp.removeAttribute("aria-hidden");
        hp.removeAttribute("tabindex");
      }
    });
    await page.getByLabel("Your name").fill("Spam Bot");
    await page.getByLabel("Company").fill("Spam Co");
    await page.getByLabel(/industry/i).fill("Spam");
    await page.getByLabel("Your role").fill("Spammer");
    await page.getByLabel(/reach you/i).fill("spam@spam.com");
    await page.getByLabel(/biggest CRM/i).fill("buy our seo services we are spam ok yes");
    await page.getByLabel(/Which service/i).selectOption("Not sure yet");
    // Setting `.value` directly via Playwright's `.fill()` doesn't always
    // route through React's synthetic event pipeline, so `react-hook-form`
    // can miss the change and the form submits with `website === ""`.
    // Use the React-friendly trick: invoke the native value setter and
    // dispatch a bubbling `input` event so RHF's onChange fires.
    await page.evaluate(() => {
      const hp = document.querySelector("input[name='website']") as HTMLInputElement | null;
      if (!hp) return;
      const setter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      )?.set;
      setter?.call(hp, "http://bot.example");
      hp.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await page.getByRole("button", { name: /send my enquiry/i }).click();
    // Same confirmation as a real submit (bots can't tell the difference).
    await expect(page.getByText(/thank you/i)).toBeVisible({ timeout: 10_000 });
    // But the network was NEVER hit — the drop is local.
    expect(postCount).toBe(0);
  });
});
