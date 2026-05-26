"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/content/site";
import { enquirySchema, serviceInterest, type EnquiryInput } from "@/lib/schemas/enquiry";
import { cn } from "@/lib/utils";

/**
 * Enquiry form — `/contact` page.
 *
 * Architecture:
 *   - Client component. Static-export build target (BAT-696 — GitHub
 *     Pages hosting), so there is NO server runtime — the form submits
 *     directly from the browser to Web3Forms (https://web3forms.com).
 *     Web3Forms handles the email send + spam filter and delivers
 *     submissions to Salomé's inbox.
 *   - `react-hook-form` + `zodResolver` drive client-side validation
 *     against the same Zod schema we have always shipped.
 *
 * Web3Forms endpoint contract:
 *   - POST JSON to `https://api.web3forms.com/submit`
 *   - Required body: `access_key` (read from `NEXT_PUBLIC_WEB3FORMS_KEY`)
 *   - Optional: `subject`, `from_name`, `replyto` (we provide all three)
 *   - Their own honeypot field: `botcheck` (we send it empty alongside
 *     our existing `website` honeypot — belt-and-braces)
 *   - Response: `{ success: boolean, message: string, data: ... }`
 *
 * The access key is public by design — even though it's stored in
 * GitHub Secrets and injected at build time, it ends up in the JS
 * bundle. Web3Forms expects this; abuse is prevented by their domain
 * allow-list (configured by Salomé in their dashboard).
 *
 * Accessibility:
 *   - Every input has `<Label htmlFor={id}>`.
 *   - Field-level errors render under each input with `aria-invalid`
 *     and `aria-describedby` linking to the error message.
 *   - Form-level errors and the confirmation message live inside an
 *     `aria-live="polite"` region so screen readers announce them.
 *
 * Honeypot: the `website` field is rendered in the DOM but visually
 * hidden, unfocusable (`tabIndex={-1}`), and `aria-hidden`. We drop the
 * submission client-side BEFORE the Web3Forms POST when it's non-empty
 * — bots that fill it never learn whether the real send happened. We
 * also pass Web3Forms' own `botcheck` empty so their filter applies
 * too.
 *
 * Tap targets: form controls get `min-h-11` (44px) to satisfy the
 * Phase 9b responsive test. shadcn Input/Textarea/Button default to a
 * smaller height that fails the 44×44 rule on mobile.
 */
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

type SubmitState =
  | { status: "idle" }
  | { status: "pending" }
  | { status: "ok" }
  | { status: "error"; message: string };

export function EnquiryForm() {
  const formId = useId();
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryInput>({
    // `@hookform/resolvers/zod` 5.x's typings expect real zod 4.x but
    // `zod 3.25.76`'s `/v4` preview surfaces a v4-shaped API at internal
    // version 3.x.0 — so TS reports a `_zod.version.minor` mismatch even
    // though the runtime is correct. Cast to bypass the type-only delta
    // until we either move to real zod 4 or downgrade resolvers to 4.x.
    resolver: zodResolver(enquirySchema as never),
    mode: "onTouched",
    defaultValues: {
      name: "",
      company: "",
      industry: "",
      role: "",
      contact: "",
      challenge: "",
      service: "CRM Audit",
      heardFrom: "",
      notes: "",
      website: "",
    },
  });

  const pending = state.status === "pending";

  const onSubmit = handleSubmit(async (data) => {
    // Honeypot: bots fill `website`; humans never do. Drop silently
    // (return "ok" without sending) so the bot can't distinguish a real
    // send from a trapped one.
    if (typeof data.website === "string" && data.website.trim().length > 0) {
      setState({ status: "ok" });
      return;
    }

    if (!WEB3FORMS_KEY) {
      // Build-time mis-configuration. Surface to the user with a direct
      // fallback so they can still reach Salomé.
      setState({
        status: "error",
        message: `The form is temporarily unavailable. Please email ${site.email} directly.`,
      });
      return;
    }

    setState({ status: "pending" });
    try {
      const payload = {
        access_key: WEB3FORMS_KEY,
        subject: `Journey AI enquiry — ${data.name} (${data.company})`,
        from_name: data.name,
        replyto: data.contact,
        botcheck: "",
        name: data.name,
        company: data.company,
        industry: data.industry,
        role: data.role,
        contact: data.contact,
        challenge: data.challenge,
        service: data.service,
        heardFrom: data.heardFrom ?? "",
        notes: data.notes ?? "",
      };
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };
      if (response.ok && body.success !== false) {
        setState({ status: "ok" });
        return;
      }
      setState({
        status: "error",
        message:
          body.message ??
          `Something went wrong sending your enquiry. Please email ${site.email} directly.`,
      });
    } catch (err) {
      console.error("[enquiry] web3forms post failed", err);
      setState({
        status: "error",
        message: `Network error sending your enquiry. Please email ${site.email} directly.`,
      });
    }
  });

  if (state.status === "ok") {
    return (
      <div
        aria-live="polite"
        className="bg-secondary text-foreground rounded-2xl px-6 py-8 text-base md:text-lg"
      >
        Thank you — I have received your message and will be in touch within 48 hours. If you need
        to reach me directly in the meantime:{" "}
        <a href={`mailto:${site.email}`} className="hover:text-primary underline">
          {site.email}
        </a>
      </div>
    );
  }

  // shadcn Input/Textarea default to a compact height that doesn't meet
  // the 44x44 tap-target rule (Phase 9b responsive test). Bump to
  // `min-h-11` here so the form is comfortable on mobile.
  const controlSizing = "min-h-11 text-base";

  // Build `aria-describedby` as the union of hint + error IDs so screen
  // readers announce both when present. The previous one-or-the-other
  // wiring meant the hint was silent the moment an error appeared.
  const describedBy = (id: string, hasHint: boolean, hasError: boolean) =>
    [hasHint ? `${id}-hint` : null, hasError ? `${id}-error` : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {state.status === "error" ? (
        // `role="alert"` already implies an assertive live region for AT
        // — adding `aria-live="polite"` on top conflicts with the implied
        // assertion mode and causes inconsistent announcements across
        // screen readers. Use the role alone for true alerts.
        <div
          role="alert"
          className="border-destructive/30 bg-destructive/5 text-destructive rounded-lg border px-4 py-3 text-sm"
        >
          {state.message}
        </div>
      ) : null}

      <Field
        id={`${formId}-name`}
        label="Your name"
        required
        error={errors.name?.message}
        hint="e.g. Ana Beridze"
      >
        <Input
          id={`${formId}-name`}
          autoComplete="name"
          required
          aria-required
          aria-invalid={!!errors.name}
          aria-describedby={describedBy(`${formId}-name`, true, !!errors.name)}
          className={controlSizing}
          {...register("name")}
        />
      </Field>

      <Field
        id={`${formId}-company`}
        label="Company"
        required
        error={errors.company?.message}
        hint="e.g. TBC Bank, Wissol Group, Duolingo"
      >
        <Input
          id={`${formId}-company`}
          autoComplete="organization"
          required
          aria-required
          aria-invalid={!!errors.company}
          aria-describedby={describedBy(`${formId}-company`, true, !!errors.company)}
          className={controlSizing}
          {...register("company")}
        />
      </Field>

      <Field
        id={`${formId}-industry`}
        label="Industry / sector"
        required
        error={errors.industry?.message}
        hint="e.g. Gaming, iGaming, fintech, dating, wellness, super app, retail, edtech"
      >
        <Input
          id={`${formId}-industry`}
          required
          aria-required
          aria-invalid={!!errors.industry}
          aria-describedby={describedBy(`${formId}-industry`, true, !!errors.industry)}
          className={controlSizing}
          {...register("industry")}
        />
      </Field>

      <Field
        id={`${formId}-role`}
        label="Your role"
        required
        error={errors.role?.message}
        hint="e.g. Head of CRM, VP Growth, CMO"
      >
        <Input
          id={`${formId}-role`}
          autoComplete="organization-title"
          required
          aria-required
          aria-invalid={!!errors.role}
          aria-describedby={describedBy(`${formId}-role`, true, !!errors.role)}
          className={controlSizing}
          {...register("role")}
        />
      </Field>

      <Field
        id={`${formId}-contact`}
        label="Best way to reach you"
        required
        error={errors.contact?.message}
        hint="Email address or LinkedIn profile URL"
      >
        <Input
          id={`${formId}-contact`}
          autoComplete="email"
          required
          aria-required
          aria-invalid={!!errors.contact}
          aria-describedby={describedBy(`${formId}-contact`, true, !!errors.contact)}
          className={controlSizing}
          {...register("contact")}
        />
      </Field>

      <Field
        id={`${formId}-challenge`}
        label="What is your biggest CRM or lifecycle challenge right now?"
        required
        error={errors.challenge?.message}
        hint="Tell me what is not working, what you have already tried, and what success would look like for you. The more specific, the better."
      >
        <Textarea
          id={`${formId}-challenge`}
          rows={5}
          required
          aria-required
          aria-invalid={!!errors.challenge}
          aria-describedby={describedBy(`${formId}-challenge`, true, !!errors.challenge)}
          className={cn(controlSizing, "min-h-32")}
          {...register("challenge")}
        />
      </Field>

      <Field
        id={`${formId}-service`}
        label="Which service are you interested in?"
        required
        error={errors.service?.message}
      >
        <select
          id={`${formId}-service`}
          required
          aria-required
          aria-invalid={!!errors.service}
          aria-describedby={describedBy(`${formId}-service`, false, !!errors.service)}
          className={cn(
            "border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 flex w-full rounded-lg border bg-transparent px-3 py-2 text-base transition-colors outline-none focus-visible:ring-3 aria-invalid:ring-3 md:text-sm",
            controlSizing,
          )}
          {...register("service")}
        >
          {serviceInterest.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={`${formId}-heardFrom`}
        label="How did you hear about Journey AI?"
        error={errors.heardFrom?.message}
        hint="e.g. GDC 2026, LinkedIn, referred by someone"
      >
        <Input
          id={`${formId}-heardFrom`}
          aria-invalid={!!errors.heardFrom}
          aria-describedby={describedBy(`${formId}-heardFrom`, true, !!errors.heardFrom)}
          className={controlSizing}
          {...register("heardFrom")}
        />
      </Field>

      <Field
        id={`${formId}-notes`}
        label="Anything else you want me to know before we talk?"
        error={errors.notes?.message}
        hint="Team size, timeline, constraints, or context that might be helpful."
      >
        <Textarea
          id={`${formId}-notes`}
          rows={5}
          aria-invalid={!!errors.notes}
          aria-describedby={describedBy(`${formId}-notes`, true, !!errors.notes)}
          className={cn(controlSizing, "min-h-32")}
          {...register("notes")}
        />
      </Field>

      {/*
       * Honeypot. Bots fill any input that looks plausible; humans never
       * see or focus this. The submit handler drops silently when
       * `website` is non-empty (returns "ok" without sending).
       *
       * `className="hidden"` is `display: none` — invisible to humans,
       * `aria-hidden` excludes it from the AT tree, `tabIndex={-1}`
       * keeps keyboard users away, and `autoComplete="off"` stops
       * password managers from filling it.
       */}
      <input
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
        {...register("website")}
      />

      <Button type="submit" size="lg" disabled={pending} className="min-h-11 px-6 text-base">
        {pending ? "Sending…" : "Send my enquiry →"}
      </Button>
    </form>
  );
}

/**
 * Inline field shell — `<Label>` + control + optional hint + error.
 *
 * Kept inline (not promoted to `components/ui/`) because the enquiry
 * form is the only consumer today; promoting prematurely violates the
 * "no abstractions for single-use code" rule in CLAUDE.md.
 */
function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div>
      <Label htmlFor={id} className="text-foreground text-base font-medium">
        {label}
        {required ? (
          <>
            {/* `*` is decorative — `aria-hidden` so screen readers don't
                announce "asterisk" inside the label. The sr-only
                "(required)" cue communicates the same thing
                semantically. The input itself carries `required` +
                `aria-required` so AT will also announce required state
                from the control. */}
            <span aria-hidden="true" className="text-muted-foreground ml-1">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </Label>
      <div className="mt-2">{children}</div>
      {/*
       * Hint stays rendered even when an error is showing so screen
       * readers can announce both via `aria-describedby` (the field
       * input wires both IDs in). Visually the error sits beneath the
       * hint — both stay subtle, the error in `text-destructive`.
       */}
      {hint ? (
        <p id={hintId} className="text-muted-foreground mt-1.5 text-sm">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-destructive mt-1.5 text-sm">
          {error}
        </p>
      ) : null}
    </div>
  );
}
