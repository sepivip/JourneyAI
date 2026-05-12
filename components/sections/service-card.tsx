import Link from "next/link";

import type { Service } from "@/content/services";
import { featureSurface } from "@/lib/feature-surfaces";
import { cn } from "@/lib/utils";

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
 * The card surface comes from `featureSurface(colorIndex)` so cards
 * cycle through the saturated brand palette (Clay's pink/teal/lavender
 * /peach/... or Miro's sticky-note set). The supporting copy (tag,
 * card-line, "Best for:" line) uses `opacity-80/85` to read as quieter
 * than the headline + main summary, which stay at full contrast. The
 * global `text-muted-foreground` is deliberately NOT used here — it's
 * tuned for the page background, not for a saturated card surface, so
 * it would either fail contrast or read as the wrong hue.
 */
export type ServiceCardProps = {
  service: Service;
  colorIndex: number;
};

export function ServiceCard({ service, colorIndex }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "focus-visible:ring-ring focus-visible:ring-offset-background block rounded-2xl p-8 shadow-sm transition-transform hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        featureSurface(colorIndex),
      )}
    >
      {/*
       * `opacity-80` (not lower) — anything below ~80% drops below WCAG 2 AA
       * 4.5:1 for `text-xs` on the most saturated card surfaces (pink,
       * ochre). Caught by axe-core. The tag still reads "quieter" than
       * the headline because it's text-xs + uppercase, without needing
       * extra opacity.
       */}
      <p className="text-xs font-medium tracking-widest uppercase opacity-80">
        {service.tag}
      </p>
      <h3 className="font-display mt-3 text-2xl font-semibold">{service.title}</h3>
      <p className="mt-2 opacity-85">{service.cardLine}</p>
      <p className="mt-4 text-base">{service.cardSummary}</p>
      <p className="mt-4 text-sm italic opacity-85">
        <span className="font-medium not-italic">Best for: </span>
        {service.bestFor}
      </p>
      <p className="mt-6 text-sm font-medium">See full details →</p>
    </Link>
  );
}
