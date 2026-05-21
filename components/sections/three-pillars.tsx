import { featureSurface } from "@/lib/feature-surfaces";
import { cn } from "@/lib/utils";

/**
 * Concept-card grid (md+), stacked on mobile. Used on Home under the
 * "What I Do" section. Each pillar is a small card with a display-font
 * title and a body paragraph.
 *
 * Server component.
 *
 * Cards cycle through `featureSurface(i)` — Clay renders pink / teal /
 * lavender / peach, Miro renders yellow / blue / pink / green. The
 * body copy uses opacity-85 against the contextual foreground so the
 * muted line still reads on the saturated surface (the global
 * `--muted-foreground` is tuned for the page background, not for a
 * saturated card).
 *
 * Layout is responsive across pillar counts:
 *   - 1 column on mobile
 *   - 2 columns at md (so a 3-pillar list lands 2+1, a 4-pillar list lands 2+2)
 *   - 4 columns at lg (so a 4-pillar list goes flat; a 3-pillar list
 *     leaves the 4th column empty — acceptable trade-off for V2 which
 *     uses 4 pillars on Home)
 * The component's name retains the historical "ThreePillars" import
 * path so existing call sites don't need to change; the brief V2 now
 * lists four pillars on Home.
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
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
