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
export const enquirySchema = z.object({
  name: z.string().min(2, "Please enter your name").max(120),
  company: z.string().min(2, "Please enter your company").max(120),
  industry: z.string().min(2, "Please enter your industry").max(120),
  role: z.string().min(2, "Please enter your role").max(120),
  contact: z.string().min(3, "Email or LinkedIn URL required").max(255),
  challenge: z.string().min(20, "Please tell me a little more").max(4000),
  service: z.enum(serviceInterest),
  heardFrom: z.string().max(255).optional().or(z.literal("")),
  notes: z.string().max(4000).optional().or(z.literal("")),
  // Honeypot. Bots fill this field, humans don't see it. Parsing must
  // SUCCEED on any value (including non-empty) so the server action can
  // see the bot's input and silently drop it — rejecting at the schema
  // boundary would surface a generic "validation error" and tell bots
  // which field is the trap. The non-empty branch is checked at runtime
  // in `submitEnquiry`.
  website: z.string().max(255).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
