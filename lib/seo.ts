import type { Metadata } from "next";
import { site } from "@/content/site";

type BuildMetadataInput = {
  /** Page-specific title. For non-home pages it is composed as `${title} — ${site.name}`. */
  title: string;
  /** Page-specific description (≤ ~160 chars). */
  description: string;
  /** Site-relative path, e.g. `/about`. Use `/` for the home page. */
  path: string;
  /**
   * Optional OpenGraph image URL. Resolved against `site.url` so callers
   * can pass either an absolute URL (`https://cdn…/og.png`) or a
   * site-relative path (`/og/about.png`). The result is always absolute.
   */
  ogImage?: string;
};

/**
 * Build a Next.js `Metadata` object for a page.
 *
 * Title rule: the home page (`path === "/"`) uses `title` verbatim — the
 * brand name belongs in the title prop in that case. Every other path is
 * composed as `${title} — ${site.name}`.
 *
 * The composed title is returned as `{ absolute }` so Next.js's metadata
 * merging does NOT re-apply the root `%s — Journey AI` template. If we
 * returned a bare string, the template would wrap our already-branded
 * title and produce `About — Journey AI — Journey AI`.
 *
 * `path` MUST be a site-relative path starting with a single `/`
 * (`/about`, `/services/braze`, `/`). The helper asserts that and joins
 * it onto `site.url` with `new URL()` so trailing-slash and segment
 * encoding are handled consistently. Protocol-relative inputs (`//host`)
 * and absolute URLs (`https://...`) are rejected up front because
 * `new URL("//host", base)` would silently switch hosts.
 *
 * Source of truth for domain, URL, and brand name is `content/site.ts`.
 */
export function buildMetadata({ title, description, path, ogImage }: BuildMetadataInput): Metadata {
  // Reject anything that isn't a clean site-relative pathname:
  // - must start with exactly one `/` (rules out absolute URLs and `//host` swaps)
  // - must not carry a query (`?`) or fragment (`#`); both would land in
  //   `alternates.canonical` and `openGraph.url` and yield broken/duplicate
  //   canonical URLs. The helper composes a canonical, so query/hash are
  //   the page's concern, not metadata's.
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("?") || path.includes("#")) {
    throw new Error(
      `buildMetadata: \`path\` must be a site-relative pathname with a single leading \`/\` and no query or fragment (got: ${JSON.stringify(path)})`,
    );
  }

  const base = new URL(site.url);
  const url = new URL(path, base).toString();
  const fullTitle = path === "/" ? title : `${title} — ${site.name}`;

  // Resolve `ogImage` to an absolute URL so OG/Twitter consumers always
  // see a fully-qualified URL regardless of whether the caller passed
  // an absolute (`https://…`) or site-relative (`/og.png`) value.
  //
  // Treat empty / whitespace-only as "not provided" — `new URL("", base)`
  // resolves to `base` and would silently emit the site root as the OG
  // image, which is worse than emitting no image at all.
  //
  // Validate the shape against the documented contract: ogImage must be
  // either (a) an absolute http(s) URL or (b) a site-relative path with
  // a single leading `/`. Everything else gets rejected up front:
  //   - `javascript:` / `data:` / other schemes — security risk in tags
  //     that get rendered/scraped by third parties
  //   - protocol-relative `//host/og.png` — host-swap (same class as `path`)
  //   - bare relative `og.png` (no leading `/`) — `new URL("og.png", base)`
  //     silently resolves it to `${base}/og.png`, which works but the
  //     contract says "site-relative starting with /"; we don't want to
  //     accept the loose form here and grow ambiguity. Callers always
  //     have the absolute path.
  // `new URL` still rejects truly-malformed values with a thrown error
  // for any input that passes this guard.
  const ogImageTrimmed = ogImage?.trim();
  if (ogImageTrimmed) {
    const isAbsoluteHttp = /^https?:\/\//i.test(ogImageTrimmed);
    const isSiteRelative = ogImageTrimmed.startsWith("/") && !ogImageTrimmed.startsWith("//");
    if (!isAbsoluteHttp && !isSiteRelative) {
      throw new Error(
        `buildMetadata: \`ogImage\` must be an absolute http(s) URL or a site-relative path with a single leading \`/\` (got: ${JSON.stringify(ogImage)})`,
      );
    }
  }
  const ogImageAbsolute = ogImageTrimmed ? new URL(ogImageTrimmed, base).toString() : undefined;

  return {
    title: { absolute: fullTitle },
    description,
    metadataBase: base,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_GB",
      images: ogImageAbsolute ? [{ url: ogImageAbsolute }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ogImageAbsolute ? [ogImageAbsolute] : undefined,
    },
  };
}
