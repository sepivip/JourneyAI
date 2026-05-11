/**
 * Home page (`/`) content.
 *
 * All copy is verbatim from `JourneyAI, boutique CRM Agency.md` — do not paraphrase.
 * British English throughout.
 */

export const home = {
  hero: {
    headline: "CRM strategy built by someone who has done it at scale.",
    subhead:
      "Most companies have CRM. Very few have lifecycle strategy. There is a difference — and it shows in your retention numbers.",
    supporting:
      "I am Salomé Gozalishvili. A CRM and lifecycle specialist with deep experience across gaming, fintech, and consumer apps. I have built reactivation systems affecting millions of users, designed lifecycle architectures for some of the world's most-played games, and helped companies turn Braze from a campaign tool into a measurable growth engine. Journey AI is the consultancy I built to bring that expertise directly to your team.",
    button: { label: "Get in touch →", href: "/contact" },
  },
  whatIDo: {
    heading: "Lifecycle strategy. Braze execution. Measurable retention.",
    body: "Journey AI is a boutique consultancy helping companies turn CRM from a campaign calendar into a growth engine. I work across gaming, fintech, super apps, and consumer products. I bring deep specialist expertise and embed with your team to audit what is broken, build what is missing, and leave you with systems that work. Depending on what you need, I can design the full lifecycle architecture myself, work alongside your existing team to shape and validate it, or build it collaboratively with you from the ground up. The model adapts to your team structure.",
    pillars: [
      {
        title: "Lifecycle architecture",
        body: "I design user journeys from first session to long-term retention and reactivation. Every stage mapped. Every trigger defined. Every segment built with intent — whether I design it independently or co-create it with your team.",
      },
      {
        title: "Braze strategy",
        body: "I have managed Braze at scale across some of the world's largest consumer apps. I know what good looks like, what common mistakes look like, and how to close the gap.",
      },
      {
        title: "Reactivation at scale",
        body: "I have designed and shipped ML-assisted reactivation systems affecting millions of users — personalising incentives to individual user motivation profiles without damaging product economics. This is not a win-back template. This is a system.",
      },
    ],
  },
  whoThisIsFor: {
    heading: "Built for companies ready to treat lifecycle as a growth function.",
    body: "I work with gaming studios, fintech companies, super apps, and consumer app businesses that have an active CRM setup and want to make it work harder. My clients include global gaming companies, Georgian market leaders like TBC and Wissol Group, and growth-stage app companies across Europe.",
    bullets: [
      "Your CRM is running but retention is not moving and you are not sure why",
      "You have tried reactivation campaigns and they are not converting — or users churn again within days",
      "You are scaling and need lifecycle architecture, not just more campaigns",
      "You want a senior practitioner in your corner — regardless of whether you have a full CRM team or need someone to own the work end to end",
    ],
  },
  services: {
    heading: "Four ways to work together.",
  },
  credibility: {
    heading: "Experience built in the field, not in theory.",
    bullets: [
      "GDC 2026 speaker: “The Player-Centric Engine: CRM's Role in Enabling Cross-Functional Growth”",
      "MWC Barcelona 2026: ESADE AI for Marketers panel",
      "Over a decade of CRM and lifecycle experience across gaming, fintech, and consumer apps",
      "ML-assisted reactivation systems shipped at scale affecting millions of active users",
      "Executive Master in Marketing and Sales, ESADE Business School",
    ],
  },
  footerCta: {
    heading: "Ready to talk?",
    body: "Book a free 30-minute scoping call. No pitch. Just a conversation about where your lifecycle is and what it could be.",
    button: { label: "Get in touch →", href: "/contact" },
  },
} as const;
