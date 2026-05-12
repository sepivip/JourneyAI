import { Resend } from "resend";

import { site } from "@/content/site";
import { emailLike, type EnquiryInput } from "@/lib/schemas/enquiry";

/**
 * Send an enquiry email to Salomé via Resend.
 *
 * Behaviour:
 *   - In Playwright runs (`PLAYWRIGHT_TEST === "1"` — injected by
 *     `playwright.config.ts`'s `webServer.env`), this is a no-op. We log
 *     a single line for visibility but never touch the network, so e2e
 *     tests can't accidentally send real mail.
 *   - Otherwise, instantiate a Resend client per-call. This means a
 *     missing `RESEND_API_KEY` fails the individual request (caller can
 *     show a friendly error) instead of crashing at module import time.
 *   - Plain-text email — keeps deliverability high and matches the
 *     boutique consultancy tone (no marketing HTML).
 *   - `replyTo` is set when the contact field matches the email regex
 *     so Salomé can reply straight from her inbox. LinkedIn-URL contacts
 *     fall back to the default reply-to (the `from` address). A naive
 *     `includes("@")` check would let a LinkedIn URL with `@` in the
 *     path slip through and trip Resend's `replyTo` validator.
 *
 * Recipient address resolution:
 *   `site.email` (from `content/site.ts`) is the single source of truth
 *   shown to users on the contact page and in the footer. The
 *   `CONTACT_EMAIL` env var is treated as an OVERRIDE for staging /
 *   tunnel-routed test inboxes; in production it should be unset so the
 *   address users see matches where the email actually goes.
 *
 * Throws on configuration errors and on Resend API errors — the server
 * action wraps the call in a try/catch and surfaces a generic message.
 */
export async function sendEnquiry(input: EnquiryInput) {
  // Two no-op conditions:
  //   1. `PLAYWRIGHT_TEST=1` — injected by `playwright.config.ts`'s
  //      `webServer.env` when the suite spawns its own local server.
  //      Local-only and covers the default Playwright run.
  //   2. `DISABLE_EMAIL_SEND=1` — explicit kill switch for environments
  //      where #1 doesn't apply, e.g. running the e2e suite against a
  //      remote `PLAYWRIGHT_BASE_URL` (Railway preview, staging). The
  //      preview can set `DISABLE_EMAIL_SEND=1` in its Railway service
  //      vars so a test run can't trigger real sends even if the
  //      preview has a live `RESEND_API_KEY`.
  //
  // Don't include any user-submitted data (company, name, contact,
  // anything from `input`) in the no-op log — when the kill switch is
  // running on a staging/preview environment it would leak real users'
  // info to whatever ships server logs. The `[email] no-op` line is
  // enough breadcrumb to know the path fired.
  if (process.env.PLAYWRIGHT_TEST === "1" || process.env.DISABLE_EMAIL_SEND === "1") {
    console.log("[email] no-op (test/disabled)");
    return;
  }

  // `||` (not `??`) so an empty-string env var falls back to the default.
  // Railway / Docker secret managers sometimes inject empty strings for
  // unset keys, and `??` would treat that as a valid override and send
  // `to: ""` straight to Resend (which rejects).
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL?.trim() || site.email;
  const from = process.env.CONTACT_FROM?.trim() || "Journey AI <hello@playerjourneyai.com>";
  if (!apiKey) throw new Error("RESEND_API_KEY not configured");

  const resend = new Resend(apiKey);
  const subject = `Enquiry — ${input.company} (${input.service})`;
  const text = [
    `Name: ${input.name}`,
    `Company: ${input.company}`,
    `Industry: ${input.industry}`,
    `Role: ${input.role}`,
    `Contact: ${input.contact}`,
    `Service interest: ${input.service}`,
    "",
    "Biggest CRM/lifecycle challenge:",
    input.challenge,
    "",
    `Heard from: ${input.heardFrom || "—"}`,
    `Notes: ${input.notes || "—"}`,
  ].join("\n");

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: emailLike.test(input.contact) ? input.contact : undefined,
    subject,
    text,
  });
  if (error) throw new Error(error.message);
}
