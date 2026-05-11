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
 * composed as `${title} — ${site.name}` so it matches the `%s — Journey AI`
 * template the root layout sets as a fallback.
 *
 * Source of truth for domain, URL, and brand name is `content/site.ts`.
 */
export function buildMetadata({ title, description, path, ogImage }: BuildMetadataInput): Metadata {
  const url = `${site.url}${path}`;
  const fullTitle = path === "/" ? title : `${title} — ${site.name}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(site.url),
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
