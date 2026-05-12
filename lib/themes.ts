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
 * External theme store — backed by an in-memory cache plus localStorage and
 * the <html> classList for persistence + DOM application.
 *
 * Designed for `useSyncExternalStore`. Lives outside React so the pre-paint
 * script and React stay consistent.
 *
 * Read priority on the snapshot:
 *   1. in-memory cache (truth after at least one write)
 *   2. <html> class (truth after the pre-paint script has run)
 *   3. localStorage (truth from a prior session)
 *   4. DEFAULT_THEME
 *
 * The cache exists so storage failures don't desync subscribers from the
 * applied CSS theme — if `setActiveTheme` fails to persist but updates the
 * DOM, the snapshot still reports the active theme.
 */
const themeListeners = new Set<() => void>();
let activeThemeCache: ThemeSlug | null = null;

function readFromDom(): ThemeSlug | null {
  if (typeof document === "undefined") return null;
  const classes = document.documentElement.classList;
  for (const t of THEMES) {
    if (classes.contains(themeClassName(t.slug))) return t.slug;
  }
  return null;
}

function readFromStorage(): ThemeSlug | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeSlug(stored) ? stored : null;
  } catch {
    // Storage can throw (Safari private mode etc.) — caller falls through.
    return null;
  }
}

function readActiveTheme(): ThemeSlug {
  if (typeof window === "undefined") return DEFAULT_THEME;
  if (activeThemeCache !== null) return activeThemeCache;
  const fromDom = readFromDom();
  if (fromDom !== null) {
    activeThemeCache = fromDom;
    return fromDom;
  }
  const fromStorage = readFromStorage();
  if (fromStorage !== null) {
    activeThemeCache = fromStorage;
    return fromStorage;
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
  // Update the in-memory cache first so subsequent reads are correct even
  // if the localStorage write below throws.
  activeThemeCache = next;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Persistence failure is non-fatal; cache + DOM stay coherent.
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
 * Mirrors `setActiveTheme()` — removes every known `theme-*` class before
 * adding the chosen one. Guards against ambiguous specificity if SSR ever
 * starts pre-rendering a default class on <html>, or if a prior class is
 * left behind by some other mechanism.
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
  var cl=document.documentElement.classList;
  for(var i=0;i<allowed.length;i++)cl.remove("theme-"+allowed[i]);
  cl.add("theme-"+slug);
}catch(e){}})();
`.trim();
