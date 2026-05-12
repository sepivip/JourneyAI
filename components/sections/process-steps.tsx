import type { ProcessBlock } from "@/content/services";
import { featureSurface } from "@/lib/feature-surfaces";
import { cn } from "@/lib/utils";

/**
 * Renders a service's "How it works." process as a sequence of labelled
 * blocks (e.g. "Week 1 — Discovery", "Week 2 — Analysis"). The numbered
 * steps within each block continue from where the previous block left
 * off — i.e. block 1 has steps 1-5 and block 2 starts at 6. The
 * continuous numbering is intentional: it mirrors how the brief reads
 * each engagement as a single ordered list partitioned into phases.
 *
 * Server component.
 *
 * The step number uses `tabular-nums` so 1- and 2-digit numbers occupy
 * the same horizontal column — keeping the start of each step's prose
 * vertically aligned regardless of whether the step is `1.` or `12.`.
 *
 * `ProcessBlock` is the canonical type from `content/services.ts` — the
 * single source of truth for every service's process shape. Importing
 * it here (rather than declaring an identical local type) prevents the
 * two definitions from drifting if the content schema evolves.
 */
export type ProcessStepsProps = {
  process: readonly ProcessBlock[];
  className?: string;
};

export function ProcessSteps({ process, className }: ProcessStepsProps) {
  // Compute the starting step number for each block by accumulating the
  // step counts of all prior blocks. `reduce` keeps the running total
  // local to the accumulator instead of using a `let cumulative` +=
  // pattern that mutates a closure variable across iterations — fine
  // here in a Server Component, but the same shape would leak state
  // across renders if this ever moved to a Client Component, so the
  // reduce-only style stays consistent.
  const blocks = process.reduce<({ start: number } & ProcessBlock)[]>((acc, block) => {
    const prev = acc[acc.length - 1];
    const start = prev ? prev.start + prev.steps.length : 1;
    acc.push({ ...block, start });
    return acc;
  }, []);

  return (
    <div className={cn("space-y-12", className)}>
      {blocks.map((block) => (
        <div key={block.label}>
          <h3 className="font-display text-2xl font-semibold">{block.label}</h3>
          {/*
           * `start={block.start}` makes the semantic OL numbering match the
           * visible badge numbering across phase boundaries (block 2 starts
           * at 6, etc.) — without it, each block's <ol> would reset to 1
           * for screen readers even though the UI shows continuous numbers.
           * The visible badge stays `aria-hidden` to avoid the SR
           * announcing the number twice.
           */}
          <ol start={block.start} className="mt-6 space-y-4">
            {block.steps.map((step, i) => {
              const n = block.start + i;
              // Each step gets its own colored badge cycling through the
              // feature palette — the long ordered list reads like a
              // sequence of colored sticky-notes, matching the Clay /
              // Miro long-scroll voltage. Cycle by global step number
              // (n - 1) so palette order is stable across blocks.
              return (
                <li key={n} className="flex items-start gap-4">
                  <span
                    aria-hidden
                    className={cn(
                      "font-display inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-semibold tabular-nums",
                      featureSurface(n - 1),
                    )}
                  >
                    {n}
                  </span>
                  <p className="pt-1.5 text-base md:text-lg">{step}</p>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}
