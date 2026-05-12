import Link from "next/link";

import { BulletList } from "@/components/sections/bullet-list";
import { SectionHeading } from "@/components/sections/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { about } from "@/content/about";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * `/about` — Salomé's bio page.
 *
 * Server component. All copy is sourced verbatim from `content/about.ts`;
 * no strings are hardcoded here. The page composes existing section
 * primitives (`SectionHeading`, `BulletList`) plus inline `<h3>+<p>`
 * pairs for the expertise sub-sections — per the plan, the 5 expertise
 * blocks are NOT a new primitive, just inline elements.
 *
 * The CTA at the foot is deliberately NOT `FooterCTA`: the brief calls
 * for a simpler single-line CTA (body + button) rather than the cream
 * surface block FooterCTA renders. We reuse `buttonVariants` and the
 * `min-h-11` tap-target augmentation pattern Hero/FooterCTA established.
 */
export const metadata = buildMetadata({
  title: "About",
  description: about.intro.slice(0, 160),
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pt-24 pb-12">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          {about.headline}
        </h1>
        <p className="text-muted-foreground mt-8 text-lg md:text-xl">{about.intro}</p>
      </section>

      {/*
       * Photo slot for Salomé at GDC 2026. The image asset is not yet
       * supplied — when it lands at `public/images/salome-gdc-2026.jpg`,
       * swap this placeholder for a `next/image` with `priority` and
       * `alt="Salomé Gozalishvili speaking at GDC 2026"`. For now we
       * render an empty soft warm-tinted div at the intended aspect
       * ratio so layout is stable.
       */}
      <section className="mx-auto max-w-3xl px-6 pb-12">
        <div className="bg-secondary aspect-[4/3] w-full rounded-2xl" aria-hidden="true" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={about.expertise.heading} />
        <div className="mt-12 space-y-12">
          {about.expertise.sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-display text-2xl font-semibold md:text-3xl">{section.title}</h3>
              <p className="text-muted-foreground mt-3 text-base md:text-lg">{section.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={about.sectors.heading} intro={about.sectors.body} />
        <BulletList items={about.sectors.bullets} className="mt-8" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={about.credentials.heading} />
        <BulletList items={about.credentials.bullets} className="mt-8" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={about.philosophy.heading} />
        <div className="mt-8 space-y-6 text-lg md:text-xl">
          {about.philosophy.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pt-12 pb-24 text-center md:text-left">
        <p className="text-lg md:text-xl">{about.cta.body}</p>
        {/* Styled `<Link>` mirrors the Hero/FooterCTA pattern: `buttonVariants`
            for the shadcn look, plus `min-h-11 px-6` to clear the 44x44
            tap-target gate the responsive spec enforces. */}
        <Link
          href={about.cta.button.href}
          className={cn(buttonVariants({ size: "lg" }), "mt-8 min-h-11 px-6 text-base")}
        >
          {about.cta.button.label}
        </Link>
      </section>
    </>
  );
}
