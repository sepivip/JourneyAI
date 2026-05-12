/**
 * Three side-by-side concept cards (md+), stacked on mobile. Used on
 * Home under the "What I Do" section. Each pillar is a small card with
 * a display-font title and a body paragraph.
 *
 * Server component.
 */
export type Pillar = {
  title: string;
  body: string;
};

export type ThreePillarsProps = {
  pillars: readonly Pillar[];
};

export function ThreePillars({ pillars }: ThreePillarsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {pillars.map((pillar) => (
        <div key={pillar.title} className="bg-secondary rounded-xl border p-8">
          <h3 className="font-display text-2xl font-semibold">{pillar.title}</h3>
          <p className="text-muted-foreground mt-3 text-base">{pillar.body}</p>
        </div>
      ))}
    </div>
  );
}
