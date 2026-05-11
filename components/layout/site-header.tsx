import Link from "next/link";

import { site } from "@/content/site";

import { MobileNav } from "./mobile-nav";

/**
 * Sticky site header. Server component. Mobile interactions live in
 * `<MobileNav />` (client). Desktop nav is plain anchors — no JS needed.
 */
export function SiteHeader() {
  return (
    <header className="border-border/60 bg-background/85 sticky top-0 z-40 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
          aria-label={`${site.name} — home`}
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground focus-visible:text-foreground text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <MobileNav items={site.nav} />
      </div>
    </header>
  );
}
