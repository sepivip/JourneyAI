/**
 * Site-wide configuration consumed by the layout, header, footer, and SEO.
 * All copy here is verbatim from the brief (`JourneyAI, boutique CRM Agency.md`)
 * — do not paraphrase. British English throughout.
 */
export const site = {
  name: "Journey AI",
  tagline: "CRM strategy built by someone who has done it at scale.",
  domain: "playerjourneyai.com",
  url: "https://playerjourneyai.com",
  email: "salome@playerjourneyai.com",
  linkedin: "https://linkedin.com/in/salomé-gozalishvili-603246159/",
  location: "Barcelona, Spain",
  description:
    "Boutique CRM and lifecycle consultancy. Braze specialist. Gaming, fintech, consumer apps.",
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
    "MWC Barcelona 2026",
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
