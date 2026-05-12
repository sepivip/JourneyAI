import { featureSurface } from "@/lib/feature-surfaces";
import { cn } from "@/lib/utils";

/**
 * Three side-by-side concept cards (md+), stacked on mobile. Used on
 * Home under the "What I Do" section. Each pillar is a small card with
 * a display-font title and a body paragraph.
 *
 * Server component.
 *
 * Cards cycle through `featureSurface(i)` — Clay renders pink / teal /
 * lavender, Miro renders yellow / blue / pink. The body copy switches
 * to a foreground-tinted opacity so the muted line still reads on the
 * saturated surface (the global `--muted-foreground` is tuned for the
 * page background, not for a saturated card).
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
      {pillars.map((pillar, i) => (
        <div
          key={pillar.title}
          className={cn(
            "rounded-xl p-8 shadow-sm transition-transform hover:-translate-y-1",
            featureSurface(i),
          )}
        >
          <h3 className="font-display text-2xl font-semibold">{pillar.title}</h3>
          <p className="mt-3 text-base opacity-85">{pillar.body}</p>
        </div>
      ))}
    </div>
  );
}
