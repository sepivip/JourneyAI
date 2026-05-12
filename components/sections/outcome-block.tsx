import { featureSurface } from "@/lib/feature-surfaces";
import { cn } from "@/lib/utils";

/**
 * "Outcome." callout — H2 + paragraph on a saturated brand surface
 * (Clay's deep teal / Miro's saturated blue, both index 1 → "featured"
 * surface per the DESIGN.md pricing-tier-card-featured pattern). Used
 * at the bottom of each service-detail page to give the concluding
 * promise its own visual weight, distinct from the regular prose
 * sections above.
 *
 * Server component.
 *
 * This is a callout, NOT a full-width section: the parent `<section>`
 * owns the page container (max-width and outer padding). The card
 * itself only owns its rounded surface and inner padding.
 */
export type OutcomeBlockProps = {
  headline: string;
  body: string;
};

export function OutcomeBlock({ headline, body }: OutcomeBlockProps) {
  return (
    <div className={cn("rounded-2xl p-8 md:p-12 shadow-md", featureSurface(1))}>
      <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
        {headline}
      </h2>
      <p className="mt-6 text-lg opacity-90 md:text-xl">{body}</p>
    </div>
  );
}
