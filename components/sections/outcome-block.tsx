/**
 * Clay-styled "Outcome." callout — H2 + paragraph on a `bg-secondary`
 * surface. Used at the bottom of each service-detail page to give the
 * concluding promise its own visual weight, distinct from the regular
 * prose sections above.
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
    <div className="bg-secondary rounded-2xl p-8 md:p-12">
      <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
        {headline}
      </h2>
      <p className="text-muted-foreground mt-6 text-lg md:text-xl">{body}</p>
    </div>
  );
}
