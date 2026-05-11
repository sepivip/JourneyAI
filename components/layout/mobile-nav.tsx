"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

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

  // Focus management: on open, focus the close button; on close,
  // restore focus to the trigger. We track whether the drawer was
  // *previously* open in a ref so the initial render (when `open` is
  // false but the drawer was never opened) doesn't steal focus from
  // wherever the page actually wants it on load.
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      // Defer to the next paint so the panel is rendered and focusable
      // (the `inert` attribute on the wrapper toggles in the same render,
      // but layout needs to settle before `.focus()` lands).
      const id = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }

    // Only restore focus if the drawer was previously open in this
    // session. Without this guard, initial mount would steal focus to
    // the hamburger trigger.
    if (wasOpenRef.current) {
      triggerRef.current?.focus();
    }
  }, [open]);

  // Focus trap: keep Tab / Shift+Tab cycling inside the panel while open.
  const onPanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const panel = panelRef.current;
    if (!panel) return;

    const focusable = panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    // The querySelectorAll result is non-empty (length > 0 checked above)
    // but TS narrows individual indices to `T | undefined`, so guard.
    if (!first || !last) return;

    const active = document.activeElement as HTMLElement | null;
    if (event.shiftKey) {
      if (active === first || !panel.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Open menu"
        className="inline-flex size-11 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>

      {/* Backdrop + drawer. Rendered unconditionally so the transition has
          something to animate against; visibility is driven by `open`.
          `inert` (when closed) removes the subtree from the tab order and
          accessibility tree — `pointer-events-none` + `opacity-0` alone
          do NOT prevent keyboard focus from entering hidden children. */}
      <div
        className={cn(
          "fixed inset-0 z-50 transition-opacity",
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
          className="absolute inset-0 h-full w-full bg-foreground/40 backdrop-blur-sm"
        />

        {/* Panel. Slides in from the right; full-height. */}
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          onKeyDown={onPanelKeyDown}
          className={cn(
            "absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-background shadow-xl transition-transform",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-16 items-center justify-end px-6">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col gap-2 px-6 pb-10">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className="flex min-h-[44px] items-center rounded-md px-2 py-3 text-lg font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
