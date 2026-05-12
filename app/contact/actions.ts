"use server";

import { site } from "@/content/site";
import { sendEnquiry } from "@/lib/email";
import { enquirySchema } from "@/lib/schemas/enquiry";

/**
 * Result returned from the enquiry server action.
 *
 *   - `ok` — submission accepted (real send OR honeypot dropped silently).
 *     The client shows the brief's confirmation message in both cases so
 *     bots can't distinguish a real submit from a silent drop.
 *   - `error` — either field-level (validation failed) or form-level
 *     (Resend/network failure). The client renders whichever set is present.
 */
export type EnquiryActionResult =
  | { status: "ok" }
  | { status: "error"; fieldErrors?: Record<string, string[]>; message?: string };

/**
 * Server action wired through React 19's `useActionState`. Pulls the form
 * payload off the `FormData`, validates with the same Zod schema the
 * client uses, drops bot submissions silently (honeypot), and hands real
 * submissions to `sendEnquiry`.
 *
 * The `_prev` arg is the previous action state — required by the
 * `useActionState` signature but unused here because each submit is
 * independent.
 */
export async function submitEnquiry(
  _prev: EnquiryActionResult | null,
  formData: FormData,
): Promise<EnquiryActionResult> {
  const raw = Object.fromEntries(formData);
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  // Honeypot — bots fill `website`, humans don't see it. Trim before the
  // truthy check: a password manager / browser autofill quirk could
  // splash whitespace into the hidden input on a legitimate visit and
  // we don't want to silently drop a real enquiry.
  // Return `ok` (not `error`) so the bot sees the same confirmation a
  // human would and doesn't probe further.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return { status: "ok" };
  }
  try {
    await sendEnquiry(parsed.data);
    return { status: "ok" };
  } catch (err) {
    console.error("[enquiry] send failed", err);
    return {
      status: "error",
      message: `Something went wrong sending your enquiry. Please email ${site.email} directly.`,
    };
  }
}
