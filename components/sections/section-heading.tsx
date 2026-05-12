/**
 * H2 with optional eyebrow + intro paragraph. Keeps section-level
 * typography rhythm consistent across pages — every section that opens
 * with a heading uses this primitive.
 *
 * Server component.
 */
export type SectionHeadingProps = {
  title: string;
  intro?: string;
  eyebrow?: string;
};

export function SectionHeading({ title, intro, eyebrow }: SectionHeadingProps) {
  return (
    <div>
      {eyebrow ? (
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {intro ? <p className="text-muted-foreground mt-6 text-lg">{intro}</p> : null}
    </div>
  );
}
