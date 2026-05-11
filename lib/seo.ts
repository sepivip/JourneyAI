import type { Metadata } from "next";
import { site } from "@/content/site";

type BuildMetadataInput = {
  /** Page-specific title. For non-home pages it is composed as `${title} — ${site.name}`. */
  title: string;
  /** Page-specific description (≤ ~160 chars). */
  description: string;
  /** Site-relative path, e.g. `/about`. Use `/` for the home page. */
  path: string;
  /** Optional OpenGraph image URL. Resolved against `site.url` when provided. */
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
  if (!path.startsWith("/") || path.startsWith("//")) {
    throw new Error(
      `buildMetadata: \`path\` must be a site-relative path with a single leading \`/\` (got: ${JSON.stringify(path)})`,
    );
  }

  const base = new URL(site.url);
  const url = new URL(path, base).toString();
  const fullTitle = path === "/" ? title : `${title} — ${site.name}`;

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
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}
