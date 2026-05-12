/**
 * Multi-theme registry + tiny external store.
 *
 * Each theme:
 *   - has a matching `:root.theme-<slug>` block in `app/globals.css`
 *   - is selectable from the floating <ThemeSwitcher /> widget
 *
 * Adding a theme = one entry here + one CSS block. Pages don't change —
 * they consume semantic tokens (`bg-secondary`, `text-foreground`, etc.).
 */
export const THEMES = [
  {
    slug: "clay",
    label: "Clay",
    blurb: "Warm cream canvas + rounded display type",
  },
  {
    slug: "miro",
    label: "Miro",
    blurb: "White canvas + soft yellow surfaces",
  },
] as const satisfies readonly { slug: string; label: string; blurb: string }[];

export type ThemeSlug = (typeof THEMES)[number]["slug"];

export const DEFAULT_THEME: ThemeSlug = "clay";

export const THEME_STORAGE_KEY = "journey-ai-theme";

const THEME_SLUGS = THEMES.map((t) => t.slug) as readonly ThemeSlug[];

export function isThemeSlug(value: unknown): value is ThemeSlug {
  return typeof value === "string" && (THEME_SLUGS as readonly string[]).includes(value);
}

export function themeClassName(slug: ThemeSlug): string {
  return `theme-${slug}`;
}

/**
 * External theme store — backed by localStorage + the <html> classList.
 *
 * Designed for `useSyncExternalStore`. Lives outside React so the pre-paint
 * script and React stay consistent.
 */
const themeListeners = new Set<() => void>();

function readActiveTheme(): ThemeSlug {
  if (typeof window === "undefined") return DEFAULT_THEME;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeSlug(stored)) return stored;
  } catch {
    // Storage can throw (Safari private mode etc.) — fall through to default.
  }
  return DEFAULT_THEME;
}

export function getActiveTheme(): ThemeSlug {
  return readActiveTheme();
}

export function getServerActiveTheme(): ThemeSlug {
  return DEFAULT_THEME;
}

export function subscribeActiveTheme(listener: () => void): () => void {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

export function setActiveTheme(next: ThemeSlug): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Persistence failure is non-fatal; DOM update below still happens.
  }
  const root = document.documentElement;
  for (const t of THEMES) {
    root.classList.remove(themeClassName(t.slug));
  }
  root.classList.add(themeClassName(next));
  for (const fn of themeListeners) fn();
}

/**
 * Pre-paint bootstrap that runs blocking in <head> via `dangerouslySetInnerHTML`.
 *
 * Sets `<html class="theme-X">` BEFORE first paint so CSS resolves on the
 * persisted theme — without this, users with a non-default stored theme would
 * see the default for a frame while React hydrates.
 *
 * The script is intentionally tiny and try/catch-wrapped so anything weird
 * (private-mode storage failure, etc.) falls back to the default theme that
 * `:root` already mirrors.
 */
export const themePreloadScript = `
(function(){try{
  var k=${JSON.stringify(THEME_STORAGE_KEY)};
  var allowed=${JSON.stringify(THEMES.map((t) => t.slug))};
  var stored=null;
  try{stored=localStorage.getItem(k);}catch(e){}
  var slug=allowed.indexOf(stored)>-1?stored:${JSON.stringify(DEFAULT_THEME)};
  document.documentElement.classList.add("theme-"+slug);
}catch(e){}})();
`.trim();
