/**
 * Helper for cycling through the brand feature surfaces defined in
 * `app/globals.css`. Components don't pick colors directly — they pick
 * an index, which resolves through whichever theme is active.
 *
 * The class strings are static so Tailwind's JIT picks them up at build
 * time (no dynamic `bg-feature-${n}` interpolation — that breaks the
 * tree-shaker). Hence the explicit table.
 *
 * `FEATURE_SURFACE_COUNT` derives from the table length so adding /
 * removing entries can't drift away from the cycle modulus.
 */
const FEATURE_SURFACE_CLASSES = [
  "bg-feature-1 text-feature-1-foreground",
  "bg-feature-2 text-feature-2-foreground",
  "bg-feature-3 text-feature-3-foreground",
  "bg-feature-4 text-feature-4-foreground",
  "bg-feature-5 text-feature-5-foreground",
  "bg-feature-6 text-feature-6-foreground",
] as const;

export const FEATURE_SURFACE_COUNT = FEATURE_SURFACE_CLASSES.length;

/**
 * Returns the bg + text class pair for a feature surface, cycling at
 * the palette length. Pass any integer (positive or negative); the
 * helper uses double-modulo to wrap into [0, FEATURE_SURFACE_COUNT-1]
 * so callers don't have to bounds-check or worry about sign.
 *
 * Indexing contract: the `index` argument is **0-based** even though
 * the CSS tokens are 1-based —
 *   `featureSurface(0)` → "bg-feature-1 text-feature-1-foreground"
 *   `featureSurface(1)` → "bg-feature-2 text-feature-2-foreground"
 *   ...
 *   `featureSurface(5)` → "bg-feature-6 text-feature-6-foreground"
 *   `featureSurface(6)` → wraps back to "bg-feature-1 ..."
 *
 * This matches how callers typically reach the helper (passing
 * `.map((_, i) => featureSurface(i))` directly from a list).
 */
export function featureSurface(index: number): string {
  // `Math.trunc` first so a float index (e.g. from `(i + 0.5)`) can't
  // make `safe` a non-integer and turn the lookup into `undefined`. The
  // contract is "any integer"; truncating silently rounds toward zero
  // rather than throwing, which keeps the helper non-failable at call
  // sites that don't bounds-check.
  const intIndex = Math.trunc(index);
  const safe =
    ((intIndex % FEATURE_SURFACE_COUNT) + FEATURE_SURFACE_COUNT) % FEATURE_SURFACE_COUNT;
  // `safe` is mathematically in [0, FEATURE_SURFACE_COUNT-1] because of the
  // double-modulo above, and the table is the same length, so the lookup
  // is always defined. Non-null assertion documents that invariant for TS
  // (whose array index inference is conservative under noUncheckedIndexedAccess).
  return FEATURE_SURFACE_CLASSES[safe]!;
}
