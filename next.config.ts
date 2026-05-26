import type { NextConfig } from "next";

/**
 * `output: "export"` — every route is prerendered to static HTML at build
 * time so the site can be hosted on GitHub Pages (no Node runtime). The
 * `app/contact` form posts directly to Web3Forms from the client; we no
 * longer ship a server action.
 *
 * `images.unoptimized` — static export disables the Next image
 * optimiser (no server to do the optimisation). Set this so any
 * `<Image>` usage falls back to the raw `src`. (Today the site has no
 * `<Image>` instances; this is defensive for future authoring.)
 *
 * `trailingSlash` — GitHub Pages serves `/about/index.html` for
 * `/about/` but 404s on `/about` (no trailing slash) without it.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
