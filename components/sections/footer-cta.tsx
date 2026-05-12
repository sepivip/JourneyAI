import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Bottom-of-page CTA block on a warm cream surface. Reused at the foot
 * of Home, About, Services overview, and Who I Work With.
 *
 * Server component.
 *
 * The CTA arrow is content-controlled — `cta.label` ships its own "→",
 * so this component renders the label verbatim.
 */
export type FooterCTAProps = {
  heading: string;
  body: string;
  cta: {
    label: string;
    href: string;
  };
};

export function FooterCTA({ heading, body, cta }: FooterCTAProps) {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          {heading}
        </h2>
        <p className="text-muted-foreground mt-4 text-lg">{body}</p>
        {/* Rendered as a Next.js `<Link>` styled with `buttonVariants` —
            see the note in `Hero` for the rationale and for why
            `min-h-11` augments the variant's `lg` size to clear the
            44x44 tap-target gate the responsive spec enforces. */}
        <Link
          href={cta.href}
          className={cn(buttonVariants({ size: "lg" }), "mt-8 min-h-11 px-6 text-base")}
        >
          {cta.label}
        </Link>
      </div>
    </section>
  );
}
