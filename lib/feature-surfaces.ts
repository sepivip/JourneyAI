/**
 * Helper for cycling through the 6 brand feature surfaces defined in
 * `app/globals.css`. Components don't pick colors directly — they pick
 * an index, which resolves through whichever theme is active.
 *
 * The class strings are static so Tailwind's JIT picks them up at build
 * time (no dynamic `bg-feature-${n}` interpolation — that breaks the
 * tree-shaker). Hence the explicit table.
 */
export const FEATURE_SURFACE_COUNT = 6;

const FEATURE_SURFACE_CLASSES = [
  "bg-feature-1 text-feature-1-foreground",
  "bg-feature-2 text-feature-2-foreground",
  "bg-feature-3 text-feature-3-foreground",
  "bg-feature-4 text-feature-4-foreground",
  "bg-feature-5 text-feature-5-foreground",
  "bg-feature-6 text-feature-6-foreground",
] as const;

export type FeatureSurfaceIndex = 0 | 1 | 2 | 3 | 4 | 5;

/**
 * Returns the bg + text class pair for a feature surface, cycling at
 * `FEATURE_SURFACE_COUNT`. Pass any integer (positive or negative); the
 * helper uses double-modulo to wrap into [0, FEATURE_SURFACE_COUNT-1]
 * so callers don't have to bounds-check or worry about sign.
 */
export function featureSurface(index: number): string {
  const safe = ((index % FEATURE_SURFACE_COUNT) + FEATURE_SURFACE_COUNT) %
    FEATURE_SURFACE_COUNT;
  return FEATURE_SURFACE_CLASSES[safe as FeatureSurfaceIndex];
}
