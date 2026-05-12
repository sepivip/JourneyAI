import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeSwitcherGate } from "@/components/theme/theme-switcher-gate";
import { site } from "@/content/site";
import { themePreloadScript } from "@/lib/themes";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(site.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} h-full antialiased`}
      // `suppressHydrationWarning` only suppresses warnings on THIS element,
      // not its children — needed because the preload script below mutates
      // <html>'s className before React hydrates. Children still get hydration
      // diff checking.
      suppressHydrationWarning
    >
      <head>
        {/* Pre-paint theme bootstrap. Runs blocking before the first paint
            so `<html>` already carries `theme-X` when CSS resolves. Prevents
            FOUC of the default theme flashing for users with a non-default
            stored preference. */}
        <script dangerouslySetInnerHTML={{ __html: themePreloadScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        {/* Skip-to-content link. Visually hidden until focused — first
            interactive target on the page so keyboard users can bypass
            the header. */}
        <a
          href="#main"
          className="bg-primary text-primary-foreground focus-visible:ring-ring focus-visible:ring-offset-background sr-only z-[60] rounded-md px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        {/* `tabIndex={-1}` makes `<main>` programmatically focusable so
            the skip link actually transfers keyboard focus to the main
            content (anchor-only would scroll without moving focus). The
            negative tabindex keeps it out of the normal tab order. */}
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        {/* <ThemeSwitcherGate /> is a tiny "use client" component that reads
            `?themes` / NEXT_PUBLIC_SHOW_THEME_SWITCHER and only then
            dynamic-imports the heavier <ThemeSwitcher /> — keeps the
            internal-only widget out of the public bundle. `useSearchParams`
            triggers a CSR bailout in Next 16; Suspense scopes the bailout
            to the gate. */}
        <Suspense fallback={null}>
          <ThemeSwitcherGate />
        </Suspense>
      </body>
    </html>
  );
}
