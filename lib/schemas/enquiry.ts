// We're on zod 3.25's v4 preview path (`zod/v4`) so the schema's runtime
// shape matches what `@hookform/resolvers/zod` expects. Importing from
// bare `zod` would land us on the legacy v3 API.
import { z } from "zod/v4";

/**
 * Service options for the "Which service are you interested in?" field.
 * Order and labels are verbatim from the brief
 * (`JourneyAI, boutique CRM Agency.md` — ENQUIRY FORM — FIELD STRUCTURE).
 */
export const serviceInterest = [
  "CRM Audit Sprint",
  "Reactivation Strategy Build",
  "CRM Workshop",
  "Fractional Advisor",
  "Not sure yet",
] as const;

/**
 * Zod schema for the enquiry form.
 *
 * 9 brief fields (7 required, 2 optional) + 1 honeypot:
 *   - name, company, industry, role, contact, challenge, service (required)
 *   - heardFrom, notes (optional — accept "" so the empty form submits cleanly)
 *   - website (honeypot — accepted by the schema regardless of content;
 *     non-empty values are dropped at runtime in `submitEnquiry`)
 *
 * Used by both the server action (`safeParse` on `FormData`) and the client
 * form (`zodResolver` for live validation).
 */
// All required string fields are trimmed BEFORE length validation so
// whitespace-only ("   ") and newline-padded ("\n\nfoo") inputs are
// rejected the same as empty. Optional fields are also trimmed so
// the email body doesn't carry stray surrounding whitespace.
const requiredString = (min: number, msg: string, max = 120) =>
  z
    .string()
    .transform((s) => s.trim())
    .pipe(z.string().min(min, msg).max(max));

// `contact` must be a recognisable address — either an email
// (something@something.tld, basic shape) or a LinkedIn URL. A bare
// "abc" technically passes `min(3)` but isn't actionable; this catches
// that. We keep the message permissive ("Email or LinkedIn URL") so the
// user understands both inputs are valid.
//
// `emailLike` is also exported and used in `lib/email.ts` to decide
// whether the `contact` value can power `replyTo` — a LinkedIn URL with
// an `@` somewhere in its path would slip through a naive `.includes("@")`
// check and get Resend to reject the send.
export const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
// LinkedIn URL — accept with or without scheme, with or without `www.`.
// Real users in the brief's examples type both `https://linkedin.com/in/x`
// and bare `linkedin.com/in/x`; rejecting the bare form would surface a
// confusing "looks valid but isn't" error.
const linkedinLike = /^(?:https?:\/\/)?(?:[\w.-]+\.)?linkedin\.com\//i;
const contactSchema = z
  .string()
  .transform((s) => s.trim())
  .pipe(
    z
      .string()
      .min(3, "Email or LinkedIn URL required")
      .max(255)
      .refine(
        (v) => emailLike.test(v) || linkedinLike.test(v),
        "Please enter a valid email address or a LinkedIn profile URL",
      ),
  );

export const enquirySchema = z.object({
  name: requiredString(2, "Please enter your name"),
  company: requiredString(2, "Please enter your company"),
  industry: requiredString(2, "Please enter your industry"),
  role: requiredString(2, "Please enter your role"),
  contact: contactSchema,
  challenge: requiredString(20, "Please tell me a little more", 4000),
  service: z.enum(serviceInterest),
  // Optional fields. `string().max(...).optional()` already accepts
  // `""` (zero-length is within max=N) and `undefined`; the previous
  // `.or(z.literal(""))` was redundant. We still trim so the email
  // body doesn't carry stray surrounding whitespace.
  heardFrom: z
    .string()
    .transform((s) => s.trim())
    .pipe(z.string().max(255))
    .optional(),
  notes: z
    .string()
    .transform((s) => s.trim())
    .pipe(z.string().max(4000))
    .optional(),
  // Honeypot. Bots fill this field, humans don't see it. Parsing must
  // SUCCEED on any value (including non-empty) so the server action can
  // see the bot's input and silently drop it — rejecting at the schema
  // boundary would surface a generic "validation error" and tell bots
  // which field is the trap. The non-empty branch is checked at runtime
  // in `submitEnquiry` (read directly off `FormData`, before parse).
  website: z.string().max(255).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
