"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";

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
 */
export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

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

  return (
    <div className="md:hidden">
      <button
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
          onClick={() => setOpen(false)}
          className="absolute inset-0 h-full w-full bg-foreground/40 backdrop-blur-sm"
        />

        {/* Panel. Slides in from the right; full-height. */}
        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={cn(
            "absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-background shadow-xl transition-transform",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-16 items-center justify-end px-6">
            <button
              type="button"
              onClick={() => setOpen(false)}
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
                onClick={() => setOpen(false)}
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
