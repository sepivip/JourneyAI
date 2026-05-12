import { EnquiryForm } from "@/components/forms/enquiry-form";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

/**
 * `/contact` — direct contact info, the "How it works" 5-step explainer,
 * and the enquiry form (BAT-655 / Phase 8).
 *
 * Server component. The only interactive surface is the `<EnquiryForm>`,
 * which is the page's single `"use client"` boundary.
 *
 * Copy is verbatim from `JourneyAI, boutique CRM Agency.md`
 * ("PAGE: CONTACT — INCLUDING ENQUIRY FORM"). Email, LinkedIn URL, and
 * location come from `content/site.ts` so a single source of truth is
 * shared with the layout's header/footer.
 */
export const metadata = buildMetadata({
  title: "Contact",
  description:
    "A 30-minute scoping call. No pitch. Just an honest conversation about where your lifecycle is and what it could be.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 pt-24 pb-12">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Let&rsquo;s talk.
        </h1>
        <p className="text-muted-foreground mt-8 text-lg md:text-xl">
          A 30-minute scoping call. No pitch. Just an honest conversation about where your lifecycle
          is and what it could be.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        {/* The email is a long string for a `text-3xl` h2 on a 390px
            iPhone (26 chars × ~30px display font ≈ 360px), so we drop a
            step on `< sm` and use `break-words` (`overflow-wrap:
            break-word`) so the address breaks only if it cannot fit,
            and the browser picks the best break point — typically at
            `@` or `.` — instead of `break-all`'s "break at any
            character" behaviour that would split "salome" mid-word. */}
        <h2 className="font-display text-2xl font-semibold break-words sm:text-3xl sm:break-normal">
          <a href={`mailto:${site.email}`} className="hover:text-primary">
            {site.email}
          </a>
        </h2>
        <p className="text-muted-foreground mt-2">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary"
          >
            LinkedIn
          </a>
        </p>
        <p className="text-muted-foreground mt-2">
          Based in {site.location}. Working with clients across Europe and globally.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="font-display text-3xl font-semibold">How it works.</h2>
        <ol className="text-muted-foreground mt-6 list-decimal space-y-3 pl-6">
          <li>
            Fill in the form below — the more detail you give, the more useful our first call will
            be
          </li>
          <li>I respond within 48 hours on working days</li>
          <li>We book a free 30-minute scoping call</li>
          <li>
            On the call, I understand your situation and recommend the right engagement if there is
            one
          </li>
          <li>If it is a good fit, I send a proposal within 3 working days</li>
        </ol>
      </section>

      <section className="mx-auto max-w-2xl px-6 py-12 pb-24">
        <EnquiryForm />
      </section>
    </>
  );
}
