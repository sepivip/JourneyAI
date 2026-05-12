"use client";

import { useSyncExternalStore } from "react";

import {
  THEMES,
  getActiveTheme,
  getServerActiveTheme,
  setActiveTheme,
  subscribeActiveTheme,
} from "@/lib/themes";
import { cn } from "@/lib/utils";

/**
 * Floating widget that lets a viewer flip between themes.
 *
 * Visibility is gated by <ThemeSwitcherGate />, which dynamic-imports this
 * module only when `?themes` is present or `NEXT_PUBLIC_SHOW_THEME_SWITCHER=1`.
 * This file therefore renders unconditionally — by the time it's loaded,
 * the gate has already opened.
 */
export function ThemeSwitcher() {
  const theme = useSyncExternalStore(
    subscribeActiveTheme,
    getActiveTheme,
    getServerActiveTheme,
  );

  return (
    <div
      role="region"
      aria-label="Theme switcher"
      className="border-border bg-card/95 supports-[backdrop-filter]:bg-card/85 fixed right-4 bottom-4 z-50 flex flex-col gap-2 rounded-2xl border p-3 shadow-lg backdrop-blur"
    >
      <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
        Theme preview
      </p>
      <div className="flex flex-col gap-1.5">
        {THEMES.map((t) => {
          const isActive = t.slug === theme;
          return (
            <button
              key={t.slug}
              type="button"
              onClick={() => setActiveTheme(t.slug)}
              aria-pressed={isActive}
              className={cn(
                "flex flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent text-foreground",
              )}
            >
              <span className="font-medium">{t.label}</span>
              <span
                className={cn(
                  "text-xs",
                  isActive ? "text-primary-foreground/80" : "text-muted-foreground",
                )}
              >
                {t.blurb}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
