"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useActionState, useEffect, useId } from "react";
import { useForm } from "react-hook-form";

import { submitEnquiry, type EnquiryActionResult } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema, serviceInterest, type EnquiryInput } from "@/lib/schemas/enquiry";
import { cn } from "@/lib/utils";

/**
 * Enquiry form — `/contact` page.
 *
 * Architecture:
 *   - Client component (the only one for this page) because the form
 *     needs interactive validation + a pending state.
 *   - `react-hook-form` + `zodResolver` drive client-side validation
 *     against the SAME schema the server action validates against.
 *   - React 19's `useActionState` wires the form's `action` to
 *     `submitEnquiry`, giving us a `pending` flag for the submit button
 *     and the action's result (ok | error) for confirmation / error UI.
 *
 * Accessibility:
 *   - Every input has `<Label htmlFor={id}>`.
 *   - Field-level errors render under each input with `aria-invalid`
 *     and `aria-describedby` linking to the error message.
 *   - Form-level errors and the confirmation message live inside an
 *     `aria-live="polite"` region so screen readers announce them.
 *
 * Honeypot: the `website` field is rendered in the DOM but visually
 * hidden, unfocusable (`tabIndex={-1}`), and not announced to assistive
 * tech (`aria-hidden`). Real users never fill it; bots that scrape the
 * DOM often do. The server action returns `ok` without sending when
 * `website` is non-empty so bots can't distinguish a drop from a real
 * submit and don't probe further.
 *
 * Tap targets: form controls get `min-h-11` (44px) to satisfy the
 * Phase 9b responsive test. shadcn Input/Textarea/Button default to a
 * smaller height that fails the 44×44 rule on mobile.
 */
export function EnquiryForm() {
  const formId = useId();
  const [state, formAction, pending] = useActionState<EnquiryActionResult | null, FormData>(
    submitEnquiry,
    null,
  );

  const {
    register,
    formState: { errors },
    setError,
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      company: "",
      industry: "",
      role: "",
      contact: "",
      challenge: "",
      service: "CRM Audit Sprint",
      heardFrom: "",
      notes: "",
      website: "",
    },
  });

  // Mirror server-side field errors back into RHF so the inputs render
  // `aria-invalid` consistently whether the failure came from the client
  // resolver or the server action's `safeParse`.
  useEffect(() => {
    if (state?.status === "error" && state.fieldErrors) {
      for (const [field, messages] of Object.entries(state.fieldErrors)) {
        if (messages && messages.length > 0) {
          setError(field as keyof EnquiryInput, { type: "server", message: messages[0] });
        }
      }
    }
  }, [state, setError]);

  if (state?.status === "ok") {
    return (
      <div
        aria-live="polite"
        className="bg-secondary text-foreground rounded-2xl px-6 py-8 text-base md:text-lg"
      >
        Thank you — I have received your message and will be in touch within 48 hours. If you need
        to reach me directly in the meantime:{" "}
        <a href="mailto:salome@playerjourneyai.com" className="hover:text-primary underline">
          salome@playerjourneyai.com
        </a>
      </div>
    );
  }

  // shadcn Input/Textarea default to a compact height that doesn't meet
  // the 44x44 tap-target rule (Phase 9b responsive test). Bump to
  // `min-h-11` here so the form is comfortable on mobile.
  const controlSizing = "min-h-11 text-base";

  return (
    <form action={formAction} noValidate className="space-y-6">
      {state?.status === "error" && state.message ? (
        <div
          aria-live="polite"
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
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${formId}-name-error` : undefined}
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
          aria-invalid={!!errors.company}
          aria-describedby={errors.company ? `${formId}-company-error` : undefined}
          className={controlSizing}
          {...register("company")}
        />
      </Field>

      <Field
        id={`${formId}-industry`}
        label="Industry / sector"
        required
        error={errors.industry?.message}
        hint="e.g. Gaming, fintech, super app, retail, edtech"
      >
        <Input
          id={`${formId}-industry`}
          aria-invalid={!!errors.industry}
          aria-describedby={errors.industry ? `${formId}-industry-error` : undefined}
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
          aria-invalid={!!errors.role}
          aria-describedby={errors.role ? `${formId}-role-error` : undefined}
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
          aria-invalid={!!errors.contact}
          aria-describedby={errors.contact ? `${formId}-contact-error` : undefined}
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
          aria-invalid={!!errors.challenge}
          aria-describedby={errors.challenge ? `${formId}-challenge-error` : undefined}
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
          aria-invalid={!!errors.service}
          aria-describedby={errors.service ? `${formId}-service-error` : undefined}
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
          aria-describedby={errors.heardFrom ? `${formId}-heardFrom-error` : undefined}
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
          aria-describedby={errors.notes ? `${formId}-notes-error` : undefined}
          className={cn(controlSizing, "min-h-32")}
          {...register("notes")}
        />
      </Field>

      {/*
       * Honeypot. Bots fill any input that looks plausible; humans never
       * see or focus this. Server action returns `ok` without sending
       * when `website` is non-empty.
       *
       * `className="hidden"` is `display: none` — invisible to humans,
       * `aria-hidden` excludes it from the AT tree, `tabIndex={-1}`
       * keeps keyboard users away, and `autoComplete="off"` stops
       * password managers from filling it. The Phase 9b honeypot test
       * removes the `hidden` class on the input to reveal it and fill
       * it as a bot would.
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
        {required ? <span className="text-muted-foreground ml-1">*</span> : null}
      </Label>
      <div className="mt-2">{children}</div>
      {hint && !error ? (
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
