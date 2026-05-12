import Link from "next/link";

import { site } from "@/content/site";

/**
 * Site footer. Server component. 3-column at md+, stacked on mobile.
 * No dark variant — Clay deliberately closes pages on warm cream surface.
 *
 * Note: `year` is evaluated at build time for statically-prerendered
 * routes, so the displayed year only refreshes on the next deploy. We
 * accept this — the site is rebuilt on every content change, and the
 * worst case is a ~24h stale year over Jan 1 of a year with no commits.
 * Avoid converting this to a client component just for the year.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    /*
     * No `mt-24` — when FooterCTA (also `bg-secondary`) sits directly above
     * the footer, the margin reveals a strip of the lighter `bg-background`
     * between them, which reads as an unintentional "white band". Letting
     * the two cream bands touch keeps the page's bottom register cohesive.
     * Pages that DON'T render FooterCTA above the footer can use the
     * natural padding inside the footer to breathe.
     */
    <footer className="border-border/60 bg-secondary border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3 md:gap-8 md:py-16">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">{site.name}</p>
          <p className="text-muted-foreground mt-3 max-w-sm text-sm">{site.description}</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
            Navigate
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-foreground hover:text-primary focus-visible:ring-ring focus-visible:ring-offset-background inline-flex min-h-11 min-w-11 items-center rounded-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-foreground hover:text-primary focus-visible:ring-ring focus-visible:ring-offset-background inline-flex min-h-11 min-w-11 items-center rounded-sm break-all transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary focus-visible:ring-ring focus-visible:ring-offset-background inline-flex min-h-11 min-w-11 items-center rounded-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                LinkedIn
              </a>
            </li>
            <li className="text-muted-foreground pt-2">{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-border/60 border-t">
        <p className="text-muted-foreground mx-auto max-w-6xl px-6 py-6 text-xs">
          © {year} {site.name}. {site.domain}
        </p>
      </div>
    </footer>
  );
}
