import { Resend } from "resend";

import type { EnquiryInput } from "@/lib/schemas/enquiry";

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
 *   - `replyTo` is set when the contact field contains an `@` so Salomé
 *     can reply straight from her inbox; LinkedIn-URL contacts fall back
 *     to the default reply-to (the `from` address).
 *
 * Throws on configuration errors and on Resend API errors — the server
 * action wraps the call in a try/catch and surfaces a generic message.
 */
export async function sendEnquiry(input: EnquiryInput) {
  if (process.env.PLAYWRIGHT_TEST === "1") {
    console.log("[test] enquiry skipped:", input.company);
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from = process.env.CONTACT_FROM ?? "Journey AI <hello@playerjourneyai.com>";
  if (!apiKey) throw new Error("RESEND_API_KEY not configured");
  if (!to) throw new Error("CONTACT_EMAIL not configured");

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
    replyTo: input.contact.includes("@") ? input.contact : undefined,
    subject,
    text,
  });
  if (error) throw new Error(error.message);
}
