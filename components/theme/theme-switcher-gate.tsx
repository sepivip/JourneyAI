"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";

/**
 * Tiny client-only gate that decides whether to dynamic-import the (heavier)
 * <ThemeSwitcher /> module at all. Without this, the switcher's chunk —
 * which includes `useSyncExternalStore`, the THEMES registry, and the cn
 * utility — would ship to every visitor even though the widget renders null
 * unless `?themes` is present or `NEXT_PUBLIC_SHOW_THEME_SWITCHER=1`.
 *
 * Gating here keeps the public-site bundle clean: the switcher module is
 * only fetched in the rare case (internal previews) that the gate opens.
 *
 * `useSearchParams` triggers a CSR bailout in Next 16 — callers wrap this in
 * <Suspense fallback={null}>.
 */

const LazyThemeSwitcher = dynamic(
  () => import("./theme-switcher").then((m) => m.ThemeSwitcher),
  { ssr: false, loading: () => null },
);

export function ThemeSwitcherGate() {
  const searchParams = useSearchParams();
  const enabledByQuery = searchParams.has("themes");
  const enabledByEnv = process.env.NEXT_PUBLIC_SHOW_THEME_SWITCHER === "1";
  if (!enabledByQuery && !enabledByEnv) return null;
  return <LazyThemeSwitcher />;
}
