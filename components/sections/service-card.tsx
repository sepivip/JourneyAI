import Link from "next/link";

import type { Service } from "@/content/services";

/**
 * Overview card for a single service. Used by `ServiceCardGrid` on the
 * Home page and on `/services`. Whole card is one clickable link to
 * `/services/${service.slug}`.
 *
 * Server component.
 *
 * Why the whole card is a single `<Link>` (rather than a smaller "See
 * full details →" affordance at the bottom):
 *   - much larger tap target on mobile
 *   - matches the rest of the site's directness — the card IS the link
 *   - no nested interactive elements / a11y traps
 *
 * The visible "See full details →" line at the bottom is presentational —
 * the `<a>` semantics live on the wrapping `<Link>`.
 */
export type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="bg-card focus-visible:ring-ring focus-visible:ring-offset-background block rounded-2xl border p-8 transition-transform hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
        {service.tag}
      </p>
      <h3 className="font-display mt-3 text-2xl font-semibold">{service.title}</h3>
      <p className="text-muted-foreground mt-2">{service.cardLine}</p>
      <p className="mt-4 text-base">{service.cardSummary}</p>
      <p className="text-muted-foreground mt-4 text-sm italic">
        <span className="font-medium not-italic">Best for: </span>
        {service.bestFor}
      </p>
      {/*
       * `text-foreground` (not `text-primary`) — the brand orange is
       * 3.01:1 against the warm-cream `bg-card`, below WCAG 2 AA's
       * 4.5:1 for `text-sm` body text. The whole card is already the
       * link target; this string is a directional cue, not the
       * affordance. Dark text on cream reads cleanly at this size.
       */}
      <p className="text-foreground mt-6 text-sm font-medium">See full details →</p>
    </Link>
  );
}
