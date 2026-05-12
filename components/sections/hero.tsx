import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Dark hero section. Used at the top of Home (and reusable for other
 * top-of-page heroes in later phases). The dark visual is achieved by
 * scoping the `.dark` class to this `<section>` only — `globals.css`
 * applies the dark token block under `.dark`, flipping `--background`,
 * `--foreground`, `--primary`, etc. for the subtree. The rest of the
 * site stays on the light cream surface.
 *
 * Server component. No interactive state.
 *
 * CTA convention: the trailing arrow (e.g. "Get in touch →") lives in
 * `cta.label` so it is content-controlled — components do not append it.
 */
export type HeroProps = {
  eyebrow?: string;
  headline: string;
  subhead: string;
  supporting: string;
  cta: {
    label: string;
    href: string;
  };
};

export function Hero({ eyebrow, headline, subhead, supporting, cta }: HeroProps) {
  return (
    <section className="dark bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        {eyebrow ? (
          <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          {headline}
        </h1>
        <p className="text-muted-foreground mt-6 text-lg md:text-xl">{subhead}</p>
        <p className="text-muted-foreground mt-6 max-w-3xl text-base md:text-lg">{supporting}</p>
        {/*
         * Rendered as a Next.js `<Link>` (not `<Button>`) so client-side
         * navigation kicks in and the element is an `<a>` semantically.
         * `buttonVariants` keeps the shadcn/base-ui button look-and-feel.
         *
         * `min-h-11` (44px) overrides the variant's `lg` height
         * (h-9 = 36px) to meet the WCAG 2.5.5 / mobile tap-target rule
         * the responsive spec enforces. `px-6` keeps the horizontal hit
         * area comfortable on touch.
         */}
        <Link
          href={cta.href}
          className={cn(buttonVariants({ size: "lg" }), "mt-10 min-h-11 px-6 text-base")}
        >
          {cta.label}
        </Link>
      </div>
    </section>
  );
}
