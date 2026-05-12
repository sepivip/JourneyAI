import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BulletList } from "@/components/sections/bullet-list";
import { OutcomeBlock } from "@/components/sections/outcome-block";
import { ProcessSteps } from "@/components/sections/process-steps";
import { SectionHeading } from "@/components/sections/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

/**
 * Lock the route to only the slugs `generateStaticParams` enumerates.
 * Without this, Next.js's default behaviour is to render unknown slugs
 * on demand at request time, which would let any visitor hit the
 * `!service` notFound branch in production via URL editing. We want the
 * route to be strictly the set of services we ship.
 */
export const dynamicParams = false;

/**
 * Enumerate every valid slug from `content/services.ts` at build so each
 * detail page is fully pre-rendered as static HTML rather than SSR'd
 * per-request. Source of truth is the `services` array — adding or
 * removing entries there flows through here automatically.
 */
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

/**
 * Per-route SEO metadata. Next 16 delivers dynamic-route params as a
 * Promise, so this is `async` and awaits `params` before use. Returns
 * an empty object for unknown slugs — `generateStaticParams` plus
 * `dynamicParams = false` above means unknown slugs return 404 before
 * this runs in production, so this branch only matters for dev.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.cardLine,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  // `content/services.ts` declares `ctaNote` as optional on the `Service`
  // type, but `services` is exported as `as const satisfies readonly
  // Service[]` so TS narrows each element to its literal shape — services
  // without the field don't include `ctaNote` in the union. An `in` guard
  // re-widens it back to "present or absent" at the access site.
  const ctaNote = "ctaNote" in service ? service.ctaNote : undefined;

  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pt-24 pb-12">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          {service.tag}
        </p>
        <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          {service.title}
        </h1>
        <p className="text-muted-foreground mt-6 text-lg md:text-xl">{service.cardLine}</p>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <SectionHeading title={service.problem.headline} />
        <div className="mt-8 space-y-6">
          {service.problem.body.map((paragraph) => (
            <p key={paragraph} className="text-muted-foreground text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <SectionHeading title="This is for you if:" />
        <BulletList items={service.whoFor} className="mt-8" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <SectionHeading title="How it works." />
        <ProcessSteps process={service.process} className="mt-8" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <SectionHeading title="Deliverables." />
        <BulletList items={service.deliverables} className="mt-8" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <OutcomeBlock headline={service.outcome.headline} body={service.outcome.body} />
      </section>

      <section className="mx-auto max-w-4xl px-6 pt-12 pb-24 text-center">
        <p className="text-muted-foreground text-base md:text-lg">
          Pricing on request. Free 30-minute scoping call first.
          {ctaNote ? ` ${ctaNote}` : ""}
        </p>
        {/* Same `<Link>` + `buttonVariants` pattern as Hero/FooterCTA so
            CTAs across the site share visual weight and the 44px tap
            target. The arrow ships in `service.ctaText`, content-controlled. */}
        <Link
          href="/contact"
          className={cn(buttonVariants({ size: "lg" }), "mt-8 min-h-11 px-6 text-base")}
        >
          {service.ctaText}
        </Link>
        <p className="text-muted-foreground mt-6 text-sm">
          {/* Focus-visible ring matches the email link in `SiteFooter` so
              keyboard users get the same indicator everywhere on the
              site. We do NOT apply `min-h-11 min-w-11` here: this link
              is a small-print fallback inside body copy, not a primary
              action, and forcing a 44px box would distort the line
              height of the surrounding `<p>`. The primary CTA is the
              `<Link>` above, which inherits its 44px tap target from
              `buttonVariants({ size: "lg" }) + "min-h-11"`. */}
          <a
            href={`mailto:${site.email}`}
            className="hover:text-primary focus-visible:ring-ring focus-visible:ring-offset-background rounded-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {site.email}
          </a>
        </p>
      </section>
    </>
  );
}
