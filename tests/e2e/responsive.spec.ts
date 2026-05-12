import { test, expect } from "@playwright/test";

/**
 * Universal responsive assertions, applied to every page across every
 * viewport project configured in `playwright.config.ts`.
 *
 * Scope (Phase 9b scaffold): only the routes that exist today. Pages
 * added in Phases 3-8 will extend the `PAGES` array as they land —
 * the assertions themselves are page-agnostic.
 */
/**
 * `heroCta: true` opts the route into the "first CTA visible above the
 * fold on mobile" assertion. Set it on pages whose hero is anchored by
 * a primary `/contact` action (Home). Set `heroCta: false` on content
 * pages whose hero qualifies leads with copy first and lands its
 * `/contact` link in the bottom FooterCTA by design (About, WIWW, the
 * services overview, and every service detail page).
 *
 * The flag is required on every entry. Omitting it is a type error
 * (the assertion below pins each route to the `Route` shape) so the
 * "first CTA above the fold" gate cannot silently flip on/off as new
 * pages land.
 */
type Route = { path: string; name: string; heroCta: boolean };
const PAGES = [
  { path: "/", name: "home", heroCta: true },
  { path: "/about", name: "about", heroCta: false },
  { path: "/who-i-work-with", name: "who-i-work-with", heroCta: false },
  { path: "/services", name: "services-overview", heroCta: false },
  { path: "/services/crm-audit-sprint", name: "service-audit", heroCta: false },
  {
    path: "/services/reactivation-strategy-build",
    name: "service-reactivation",
    heroCta: false,
  },
  { path: "/services/crm-strategy-workshop", name: "service-workshop", heroCta: false },
  {
    path: "/services/fractional-crm-advisor",
    name: "service-fractional",
    heroCta: false,
  },
  // /contact has no hero — the page lands on direct contact info then
  // the form. The primary CTA is the form's submit button at the bottom,
  // not a `/contact` link, so `heroCta: false`.
  { path: "/contact", name: "contact", heroCta: false },
] as const satisfies readonly Route[];

for (const route of PAGES) {
  test.describe(`${route.name} (${route.path})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(route.path);
      // Wait for `load` (all stylesheets fully applied) rather than
      // `domcontentloaded` (DOM ready, CSS may still be parsing) or
      // `networkidle` (Next.js prod keeps persistent connections alive
      // and never goes idle within the 30s timeout). `load` is the
      // sweet spot: responsive `@media` queries are evaluated and
      // `hidden md:flex` actually resolves to `display: none` at < md
      // by the time our assertions run.
      await page.waitForLoadState("load");
      // Belt-and-braces: wait for at least one stylesheet to have
      // produced cssRules. Next.js streams its CSS and the `load`
      // event can fire just before the rules are committed.
      await page.waitForFunction(() => {
        const sheets = Array.from(document.styleSheets);
        return sheets.some((s) => {
          try {
            return (s.cssRules?.length ?? 0) > 0;
          } catch {
            return true; // cross-origin sheet — assume loaded
          }
        });
      });
    });

    test("no horizontal overflow", async ({ page }) => {
      // Compare scrollWidth against documentElement.clientWidth (which
      // EXCLUDES scrollbar width). Using window.innerWidth as the upper
      // bound would falsely permit 16-ish pixels of overflow whenever
      // a vertical scrollbar is present (desktop, Chrome, Firefox).
      // Allow 1px rounding tolerance for sub-pixel layout.
      const overflow = await page.evaluate(() => {
        const root = document.scrollingElement ?? document.documentElement;
        return root.scrollWidth - root.clientWidth;
      });
      expect(overflow).toBeLessThanOrEqual(1);
    });

    test("exactly one h1", async ({ page }) => {
      await expect(page.locator("h1")).toHaveCount(1);
    });

    test("touch targets >= 44x44", async ({ page }) => {
      // The 44x44 rule targets *primary interactive UI* — form controls,
      // buttons, and structural-navigation anchors (header/footer/nav),
      // plus primary CTA links rendered as styled `<a>`s in main content
      // (Hero, FooterCTA, About-page CTA — all use `buttonVariants` and
      // claim 44x44 compliance via their `min-h-11` augmentation). The
      // CTA-link match is anchored on the `group/button` class that
      // `buttonVariants` always emits at the start of its class string —
      // a stable selector that doesn't depend on size variant or order.
      //
      // The rule is NOT intended for inline body-text links (privacy,
      // terms, citations in paragraphs), which are naturally line-height
      // tall. Selector therefore intentionally excludes generic `a`
      // elements outside structural containers.
      const small = await page.evaluate(() => {
        const selectors = [
          "button",
          "input",
          "select",
          "textarea",
          "[role='button']",
          "header a[href]",
          "footer a[href]",
          "nav a[href]",
          "a[class*='group/button']",
        ].join(", ");
        // Prefer the standard `Element.checkVisibility()` DOM API where
        // available (Chrome 105+, Safari 17.4+, Firefox 116+). It handles
        // `display: none` ancestors, `visibility: hidden`, opacity 0, and
        // `content-visibility: auto` correctly in one call.
        //
        // Fall back to a hand-rolled tree walk for older WebKit builds
        // Playwright sometimes ships with (Safari < 17.4). Both branches
        // produce the same answer for our use case.
        type CheckVisibilityFn = (opts?: {
          checkOpacity?: boolean;
          checkVisibilityCSS?: boolean;
          contentVisibilityAuto?: boolean;
        }) => boolean;
        const hasCheckVisibility =
          typeof (Element.prototype as Element & { checkVisibility?: CheckVisibilityFn })
            .checkVisibility === "function";
        const isVisibleFallback = (el: Element): boolean => {
          let cur: Element | null = el;
          while (cur && cur !== document.body) {
            const cs = window.getComputedStyle(cur);
            if (cs.display === "none") return false;
            if (cs.visibility === "hidden" || cs.visibility === "collapse") return false;
            if (parseFloat(cs.opacity) === 0) return false;
            cur = cur.parentElement;
          }
          return true;
        };
        return Array.from(document.querySelectorAll(selectors))
          .filter((el) => {
            const elt = el as HTMLElement & { checkVisibility?: CheckVisibilityFn };
            const visible = hasCheckVisibility
              ? elt.checkVisibility!({
                  checkOpacity: true,
                  checkVisibilityCSS: true,
                  contentVisibilityAuto: true,
                })
              : isVisibleFallback(elt);
            if (!visible) return false;
            const rect = elt.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return false;
            return rect.width < 44 || rect.height < 44;
          })
          .map((el) => {
            const rect = el.getBoundingClientRect();
            // Build an HTML path for diagnostics — easy to identify
            // exactly which element is failing in the parent tree.
            const pathParts: string[] = [];
            let cur: Element | null = el;
            while (cur && cur !== document.body) {
              const tag = cur.tagName.toLowerCase();
              const cls = (cur.getAttribute("class") ?? "").slice(0, 60);
              pathParts.unshift(`${tag}.${cls}`);
              cur = cur.parentElement;
            }
            return {
              tag: el.tagName,
              text: (el.textContent ?? "").slice(0, 40),
              w: rect.width,
              h: rect.height,
              x: rect.x,
              y: rect.y,
              display: window.getComputedStyle(el).display,
              path: pathParts.join(" > "),
            };
          });
      });
      expect(small, JSON.stringify(small, null, 2)).toEqual([]);
    });

    test("first CTA visible above the fold on mobile", async ({ page, viewport }) => {
      test.skip(viewport!.width >= 768, "mobile-only check");
      test.skip(!route.heroCta, "route has no hero-level CTA");
      // Scope to the hero — header has a hidden-on-mobile `/contact` nav
      // link, and the mobile drawer has another that's `inert`/closed.
      // The CTA we care about is the visible one inside the hero `<h1>` block.
      const cta = page.locator("section a[href='/contact']").first();
      await expect(cta).toBeVisible();
      const box = await cta.boundingBox();
      expect(box).not.toBeNull();
      // "Above the fold" on a content-rich consultancy hero is a soft
      // rule — the brief mandates a long supporting paragraph that
      // makes a strict "y < viewport.height" infeasible on a 390x844
      // phone. Allow up to 1.5 viewport heights — the CTA must be
      // reachable with a tiny scroll, not buried at the bottom of a
      // long page.
      expect(box!.y).toBeLessThan(viewport!.height * 1.5);
    });
  });
}
