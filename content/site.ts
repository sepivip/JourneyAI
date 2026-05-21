/**
 * Site-wide configuration consumed by the layout, header, footer, and SEO.
 * All copy here is verbatim from the brief (`JourneyAI, boutique CRM Agency V2.md`)
 * — do not paraphrase. British English throughout.
 */
export const site = {
  name: "Journey AI",
  tagline: "CRM advisory, built by someone who has done CRM at scale.",
  domain: "playerjourneyai.com",
  url: "https://playerjourneyai.com",
  email: "salome@playerjourneyai.com",
  linkedin: "https://linkedin.com/in/salomé-gozalishvili-603246159/",
  location: "Barcelona, Spain",
  description:
    "Senior CRM advisory practice. Lifecycle and loyalty strategy for gaming, fintech, and consumer apps.",
  nav: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Who I Work With", href: "/who-i-work-with" },
    { label: "Contact", href: "/contact" },
  ],
  credentials: [
    "Braze specialist",
    "Gaming",
    "Fintech",
    "Consumer apps",
    "GDC 2026 speaker",
    "ESADE",
    "MWC Barcelona 2026 panelist",
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
