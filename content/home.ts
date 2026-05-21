/**
 * Home page (`/`) content.
 *
 * All copy is verbatim from `JourneyAI, boutique CRM Agency V2.md` — do not paraphrase.
 * British English throughout.
 */

export const home = {
  hero: {
    headline: "CRM advisory, built by someone who has done CRM at scale.",
    subhead:
      "Most companies have CRM. Very few have lifecycle and loyalty strategy. There is a difference and it shows in your retention numbers.",
    supporting:
      "I am Salomé Gozalishvili. A CRM and lifecycle advisor with deep experience across gaming, fintech, and consumer apps. I have built reactivation and loyalty systems affecting millions of users, designed lifecycle architectures for some of the world's most-played games, and helped companies turn Braze from a campaign tool into a measurable growth engine. Journey AI is the advisory practice I built to bring that expertise directly to your team.",
    button: { label: "Get in touch →", href: "/contact" },
  },
  whatIDo: {
    heading: "Lifecycle advisory. Loyalty strategy. Measurable retention.",
    body: "Journey AI is a senior CRM advisory practice helping companies turn the lifecycle from a campaign calendar into a growth engine. I advise across gaming, fintech, iGaming, dating, and consumer apps. I bring specialist depth and embed with your team to audit monetisation and conversion, identify what is broken, build the growth strategy that is missing, and leave you with systems that work for revenue growth. Depending on what you need, I can design the full lifecycle and loyalty architecture myself, work alongside your existing team to shape and validate it, or build it collaboratively with you from the ground up. The model adapts to your team structure. This is an advisory, not an agency. The output is senior judgement, frameworks, and decisions your leadership can act on — not weekly campaigns.",
    pillars: [
      {
        title: "CRM Audit",
        body: "A focused diagnostic of your current lifecycle communications. I review what you send, where the gaps are, and what to fix first. You leave with a written gap analysis, a 90-day roadmap, and the top five priorities to implement next.",
      },
      {
        title: "Lifecycle Strategy",
        body: "I work with your senior leaders and your CRM team to design the strategy your lifecycle function will run on for the next 12 to 36 months. Framework, KPIs, operating model, team restructuring and headcount maturity curve. Includes a workshop with the team and a final presentation to senior leadership.",
      },
      {
        title: "Loyalty Strategy",
        body: "I design or audit your loyalty programme as a revenue lever, not a points scheme. Cohort strategy, tier and reward architecture, behavioural framework, loyalty economics, and how to operationalise the programme in CRM. Includes workshop and senior leadership presentation.",
      },
      {
        title: "CRM Technical Setup",
        body: "Senior advisory on the technical foundation under your CRM, platform selection, data integration, event architecture, and migration planning. Vendor-neutral. For teams choosing a new CRM, planning a move, or stitching their data together.",
      },
    ],
  },
  whoThisIsFor: {
    heading: "Built for companies ready to treat lifecycle as a growth function.",
    body: "I work with gaming studios, iGaming operators, fintech companies, super apps, dating and wellness apps, and consumer businesses that have an active CRM setup and want to make it work harder. My clients include global companies in fintech, Georgian market leaders, and growth-stage app companies across Europe.",
    bullets: [
      "Your CRM is running but retention is not moving and you are not sure why",
      "You have tried reactivation campaigns and they are not delivering results, or users churn again within days",
      "You are scaling and need lifecycle architecture, not just more campaigns",
      "You need to structure your loyalty engine but do not know where to start",
      "You are choosing or migrating CRM platforms and want senior, vendor-neutral judgement before you sign a contract",
      "You want a senior practitioner in your corner, regardless of whether you have a full CRM team or need someone to own the work end to end",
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
