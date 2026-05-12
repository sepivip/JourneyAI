"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

type MobileNavItem = {
  readonly label: string;
  readonly href: string;
};

type MobileNavProps = {
  items: readonly MobileNavItem[];
};

/**
 * Hamburger + full-screen drawer. Hidden on md+ — the desktop nav inside
 * `<SiteHeader />` takes over above that breakpoint.
 *
 * Closes on: link click, Escape key, outside click (backdrop). Locks body
 * scroll while open. Tap targets are ≥ 44×44 (size-11 = 2.75rem = 44px).
 *
 * Modal focus management — because the panel claims `role="dialog"
 * aria-modal="true"`, we owe the keyboard contract:
 *   - on open, move focus into the panel (the close button)
 *   - on close, restore focus to the trigger
 *   - while open, trap Tab/Shift+Tab inside the panel
 * Implemented inline here rather than pulling in a focus-trap library;
 * the drawer only has a small known set of focusable children
 * (close button + nav links), so a minimal manual trap is sufficient.
 */
export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // If the viewport crosses into `md+` while the drawer is open, the
  // `md:hidden` CSS hides the drawer + trigger but `open` state stays true.
  // That leaves `body.overflow = hidden` and the Escape/tab-trap listeners
  // running for an invisible UI. Force-close on the breakpoint crossover.
  //
  // `matchMedia.addEventListener('change', ...)` is the modern API; older
  // Safari/iOS (<14) only ship the deprecated addListener/removeListener.
  // Feature-detect so we get the same listener semantics on both.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    }
    const legacy = mql as MediaQueryList & {
      addListener?: (listener: (e: MediaQueryListEvent) => void) => void;
      removeListener?: (listener: (e: MediaQueryListEvent) => void) => void;
    };
    legacy.addListener?.(onChange);
    return () => legacy.removeListener?.(onChange);
  }, []);

  // Close on Escape, lock body scroll while open.
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Focus management:
  //   - On open: focus the close button.
  //   - On close *via Escape / backdrop / close-button*: restore focus
  //     to the hamburger trigger (the AT-expected behaviour for closing
  //     a modal).
  //   - On close *via a nav link click*: DO NOT restore. Let the
  //     navigation take focus (the new page renders, the user's intent
  //     is to go there, not back to the trigger).
  //
  // `restoreFocusOnCloseRef` flips false right before a link-click
  // dispatches the close, and resets to true at the start of every
  // open() — so it's "consume once, then reset".
  const restoreFocusOnCloseRef = useRef(true);
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      restoreFocusOnCloseRef.current = true;
      // Defer to the next paint so the panel is rendered and focusable
      // (the `inert` attribute on the wrapper toggles in the same render,
      // but layout needs to settle before `.focus()` lands).
      const id = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }

    // Only restore focus if the drawer was previously open in this
    // session AND the close wasn't from a link-click (which carries its
    // own focus target — the new page).
    if (wasOpenRef.current && restoreFocusOnCloseRef.current) {
      triggerRef.current?.focus();
    }
  }, [open]);

  // Focus trap on Tab / Shift+Tab. Listened at the document level (not on
  // the panel) while open so we also catch the case where focus has
  // somehow ended up outside the panel — e.g., before the rAF focus
  // transfer lands, or if a browser extension/page script moved focus.
  // Without document-level handling, an active element outside the panel
  // would let Tab escape into the underlying page despite `aria-modal`.
  useEffect(() => {
    if (!open) return;

    const onTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      // `querySelectorAll` guarantees `length > 0` here, but TS narrows
      // individual indices to `T | undefined`, so guard.
      if (!first || !last) return;

      const active = document.activeElement as HTMLElement | null;
      const activeInsidePanel = !!active && panel.contains(active);

      if (!activeInsidePanel) {
        // Focus drifted outside the panel — yank it back in.
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onTab);
    return () => document.removeEventListener("keydown", onTab);
  }, [open]);

  /*
   * Drawer rendered into `document.body` via a portal so it escapes any
   * ancestor that establishes a containing block for `position: fixed` —
   * notably the sticky <header>'s `backdrop-filter: blur(...)` (per CSS
   * spec, `backdrop-filter` makes the element a containing block for
   * fixed descendants). Before the portal, the drawer was clipped to the
   * 64px-tall header and only the X close button was visible on mobile.
   */
  const drawer = (
    <div
      className={cn(
        // `overflow-hidden` clips the panel's `translate-x-full`
        // off-screen position so it doesn't extend the document scroll
        // width by `max-w-sm` (384px) when closed.
        "fixed inset-0 z-50 overflow-hidden transition-opacity md:hidden",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
      inert={!open ? true : undefined}
    >
        {/* Backdrop — click anywhere outside the panel closes the drawer.
            Implemented as a presentational `<div>` (not a focusable
            `<button>`) so it stays out of the tab order without needing
            `aria-hidden` on a focusable element — the close button inside
            the panel is the canonical "close" affordance for assistive
            tech. */}
        <div
          aria-hidden="true"
          onClick={close}
          className="bg-foreground/40 absolute inset-0 h-full w-full backdrop-blur-sm"
        />

        {/* Panel. Slides in from the right; full-height. */}
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={cn(
            "bg-background absolute top-0 right-0 flex h-full w-full max-w-sm flex-col shadow-xl transition-transform",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          {/*
            Defense-in-depth tabIndex: `inert` on the wrapper above removes
            the entire subtree from the tab order in all modern browsers
            (Chrome 102+, Edge 102+, Firefox 112+, Safari 15.5+, all
            shipped well before this project's baseline). Belt-and-braces:
            explicitly set tabIndex={-1} on every focusable child when
            closed so older user agents that ignore `inert` still don't
            let keyboard users tab through hidden navigation.
          */}
          <div className="flex h-16 items-center justify-end px-6">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              aria-label="Close menu"
              tabIndex={open ? undefined : -1}
              className="text-foreground hover:bg-muted focus-visible:ring-ring focus-visible:ring-offset-background inline-flex size-11 items-center justify-center rounded-md transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col gap-2 px-6 pb-10">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={open ? undefined : -1}
                onClick={() => {
                  // Link-click close: skip the focus-restore-to-trigger
                  // step in the close effect so the activated navigation
                  // can take focus on the new page.
                  restoreFocusOnCloseRef.current = false;
                  close();
                }}
                className="text-foreground hover:text-primary focus-visible:ring-ring focus-visible:ring-offset-background flex min-h-[44px] items-center rounded-md px-2 py-3 text-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
    </div>
  );

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        // `aria-controls` is set only on the client — the portaled dialog
        // doesn't exist during SSR (the portal renders `null` while
        // `document` is undefined), so a server-rendered aria-controls
        // would dangle. After hydration, the portal mounts under <body>
        // and keeps the panel in the DOM (inert/opacity-0 when closed),
        // so the relationship is permanently valid client-side.
        //
        // The SSR→hydration attribute delta is patched silently by React
        // 19 (attribute mismatches don't error, only content does), so
        // no `suppressHydrationWarning` is needed on the button.
        // `aria-haspopup="dialog"` carries the relationship semantic for
        // AT that reach the trigger before the portal hydrates.
        aria-controls={typeof document !== "undefined" ? panelId : undefined}
        aria-haspopup="dialog"
        aria-label="Open menu"
        className="text-foreground hover:bg-muted focus-visible:ring-ring focus-visible:ring-offset-background inline-flex size-11 items-center justify-center rounded-md transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>
      {/*
       * Portal is rendered conditionally on `typeof document !== "undefined"`.
       * On SSR the guard is false and we return `null` (`document` is
       * unavailable on the server). On the client the guard is true on the
       * first client render and `createPortal` mounts the drawer directly
       * under `document.body` — that target is OUTSIDE the React-hydrated
       * subtree, so there's no hydration mismatch even though server and
       * client produce different output at this position. The drawer is
       * closed-by-default, so the absence of the portal during the brief
       * pre-hydration window has no visible effect.
       */}
      {typeof document !== "undefined" ? createPortal(drawer, document.body) : null}
    </div>
  );
}
