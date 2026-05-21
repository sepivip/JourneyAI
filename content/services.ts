/**
 * Service definitions — the single source of truth.
 *
 * - The Services overview page (`/services`) maps over this array.
 * - The dynamic detail route (`/services/[slug]`) uses `slug` to look up an entry.
 * - `generateStaticParams` enumerates these slugs at build.
 *
 * Adding a new service is **one entry in this array** — `ServiceSlug` is
 * derived from the array below via `as const satisfies`, so the literal union
 * updates automatically without any second edit.
 *
 * All copy is verbatim from `JourneyAI, boutique CRM Agency V2.md`. British English.
 * Do not paraphrase Salomé's words.
 */

export type ProcessBlock = {
  /** e.g. "Week 1 — Discovery and Async Review" */
  label: string;
  /** Numbered steps within this block. Numbering is continuous across blocks at render time. */
  steps: readonly string[];
};

export type Service = {
  slug: string;
  title: string;
  /** Page-tag eyebrow text, e.g. "3 WEEKS · FIXED SCOPE · PRICING ON REQUEST" */
  tag: string;
  /** Short duration phrase used in cards, e.g. "3 weeks" */
  duration: string;
  /** One-line summary shown on overview cards beneath the title */
  cardLine: string;
  /** Longer paragraph shown on overview cards */
  cardSummary: string;
  /** "Best for:" line on overview cards */
  bestFor: string;
  /**
   * CTA button label on the detail page. Includes the trailing "→" arrow.
   * Convention: every CTA label in `content/` ships the arrow in the string
   * (see `home.ts`, `about.ts`, `who-i-work-with.ts`) so it's content-controlled,
   * not Button-component-controlled.
   */
  ctaText: string;
  problem: {
    headline: string;
    /** Paragraphs in order */
    body: readonly string[];
  };
  /** "This is for you if:" bullet list */
  whoFor: readonly string[];
  /** Week-by-week or phase-by-phase process blocks */
  process: readonly ProcessBlock[];
  /** "Deliverables." bullet list */
  deliverables: readonly string[];
  outcome: {
    headline: string;
    body: string;
  };
  /** Optional small-print note shown beneath the CTA (e.g. travel costs, baseline engagement) */
  ctaNote?: string;
};

export const services = [
  {
    slug: "crm-audit",
    title: "CRM Audit",
    tag: "3 WEEKS · FIXED SCOPE · PRICING ON REQUEST",
    duration: "3 weeks",
    cardLine:
      "Find out exactly why your lifecycle communications are not converting and what to fix first.",
    cardSummary:
      "A structured three-week audit of your current CRM communications and lifecycle architecture. I review your channels, journeys, segmentation, reactivation flows, and measurement approach. You get a written gap analysis, a 90-day roadmap, and your top five priorities to implement next.",
    bestFor:
      "Leaders who feel their CRM is running but retention is not moving. The fastest path from confusion to clarity.",
    ctaText: "Book the Audit →",
    problem: {
      headline:
        "Your CRM is running. Retention and monetisation are not moving. You do not know why.",
      body: [
        "Your team is busy. Campaigns are going out. You have your platform set up, segments built, welcome flows running. But retention and monetisation are flat. Reactivation is not converting. You are not sure whether the problem is strategy, execution, measurement, or all three.",
        "The Audit answers that question in three weeks. You walk away with a written gap analysis, a 90-day roadmap, and a top-five priority list your team can start on next week.",
      ],
    },
    whoFor: [
      "You are using Braze or a comparable platform and your campaigns are live but your lifecycle impact is unclear",
      "You inherited a CRM setup and want senior judgement on whether it is built correctly before investing more into it",
      "You are a CRM, growth, or product leader who wants an independent senior review before presenting to your leadership",
      "You are launching a new product and want to build the lifecycle architecture correctly from the start",
      "You have a team who can execute but need a senior advisor to diagnose the problem first",
    ],
    process: [
      {
        label: "Week 1 — Discovery and Async Review",
        steps: [
          "60-minute kickoff call: I map your current lifecycle architecture, team setup, and goals",
          "You share platform access (view only), campaign data, and retention metrics",
          "I audit your full lifecycle: onboarding, engagement, lapse triggers, reactivation flows",
          "I review your segmentation logic, message frequency, channel mix, and personalisation depth",
        ],
      },
      {
        label: "Week 2 — Gap Analysis and Prioritisation",
        steps: [
          "I identify the gaps in your current communications — ranked by revenue impact vs implementation effort",
          "I build the gap analysis document: what is working, what is broken, what is missing entirely",
          "I model the 90-day roadmap: what to do in 30 days, 60 days, and 90 days",
          "I write the top-five priorities, the specific moves your team should start with next week",
        ],
      },
      {
        label: "Week 3 — Readout and Handoff",
        steps: [
          "90-minute senior leadership readout: I walk you through findings and recommendations, your team asks everything",
          "You receive the written action plan your team can execute immediately",
          "Follow-up call included, 4 weeks after delivery to check execution progress",
        ],
      },
    ],
    deliverables: [
      "Lifecycle Communications Map — visual overview of your current state vs best practice",
      "Gap Analysis — every category audited, scored and explained",
      "90-Day Roadmap — prioritised initiatives sequenced by impact and effort",
      "Top Five Priorities — the specific moves to make next week, next month, next quarter",
      "Quantified Revenue Leakage — where we can model it, the audit puts numbers on what is recoverable",
      "Senior leadership debrief — working session with your leadership team",
      "Follow-up call — 4 weeks after delivery",
    ],
    outcome: {
      headline: "You know what is broken. Your team knows what to do next.",
      body: "You walk away with complete clarity on where your lifecycle is underperforming and why. Not a vague list of best practices but a specific, prioritised action plan written for your setup, your team, and your product.",
    },
    ctaNote: "Pricing on request. Free 30-minute scoping call first.",
  },
  {
    slug: "lifecycle-strategy",
    title: "Lifecycle Strategy",
    tag: "6–8 WEEKS · FIXED SCOPE · PRICING ON REQUEST",
    duration: "6–8 weeks",
    cardLine:
      "The strategic foundation your lifecycle function will run on for the next 12 to 36 months.",
    cardSummary:
      "I work with your senior leaders and your CRM team to design the lifecycle strategy, the KPI architecture, the operating model, and the team, including headcount and the full maturity curve. Includes a workshop with the team and a final presentation to your senior leadership.",
    bestFor:
      "Leaders building or rebuilding the lifecycle function. Companies whose existing playbook has run out of road.",
    ctaText: "Start the conversation →",
    problem: {
      headline: "Your team is delivering. The strategy underneath them is not.",
      body: [
        "Your CRM team is technically capable. They ship campaigns, they run journeys, they hit their quarterly OKRs. But the strategy underneath the work has not had a senior reset in years. The KPIs do not connect cleanly to the business model. The team is structured around what existed three years ago, not what the function needs now. Leadership cannot see the impact of CRM in the language of revenue or retention.",
        "You need a strategic foundation, not a list of campaigns. This engagement builds it.",
      ],
    },
    whoFor: [
      "You are a CRM, growth, or product leader who needs senior strategic input to build or rebuild the lifecycle function",
      "Your CRM team has outgrown its current playbook and you need the next chapter designed",
      "You are restructuring the team and want a senior advisor to design the operating model and headcount plan",
      "You need a strategy your senior leadership will actually fund with KPIs, business impact, and a clear team plan",
      "You have completed an audit and want a senior advisor to lead the full strategic build",
    ],
    process: [
      {
        label: "Weeks 1–2 — Discovery and Diagnostic",
        steps: [
          "Senior interviews with your leadership team — CEO, CMO, CPO, CFO, Head of Data, Head of CRM",
          "Audit of your current lifecycle if not already completed",
          "Benchmark against comparable companies in your vertical",
          "Diagnose the strategic gaps: what is missing, what is misaligned, what is over-invested",
        ],
      },
      {
        label: "Weeks 3–4 — Strategic Framework and KPIs",
        steps: [
          "Define the strategic framework: what lifecycle is for, in language your CEO and CFO accept",
          "Map the customer lifecycle as a system: acquisition → activation → engagement → retention → reactivation → win-back",
          "Design the KPI architecture: north-star, leading and diagnostic metrics, and how they connect",
          "Design the measurement approach for the key metrics",
        ],
      },
      {
        label: "Weeks 5–6 — Operating Model and Team",
        steps: [
          "Design the operating model: campaign intake, prioritisation, brief-to-launch cadence, decision rights",
          "Design the team — the roles you need, sequenced over 6, 12, and 24 months",
          "Build the headcount maturity curve: where your team is today, what it should look like at each stage of maturity, and what each hire unlocks",
          "Map the team restructuring plan if needed — what changes, who owns what, how it interfaces with adjacent functions",
        ],
      },
      {
        label: "Weeks 7–8 — Workshop and Senior Leadership Presentation",
        steps: [
          "Full-day workshop with your CRM team and adjacent stakeholders — walk through the strategy, pressure-test it, agree the operating model",
          "Each function leaves the workshop with explicit commitments",
          "Build the senior leadership deck — designed to secure commitment, budget and headcount",
          "90-minute presentation to your C-suite or VP layer",
          "12-month roadmap with quarterly milestones handed over",
        ],
      },
    ],
    deliverables: [
      "Strategic Framework Document — the written advisory deliverable",
      "KPI Architecture and Scorecard Template",
      "Operating Model Playbook — intake, prioritisation, cadence, decision rights",
      "Team and Headcount Plan — roles, sequencing, and the full maturity curve",
      "Team Restructuring Plan — where applicable",
      "Full-day Workshop — facilitated with your team",
      "Senior Leadership Deck — yours to keep and use",
      "90-minute Senior Leadership Presentation — facilitated by Salomé",
      "12-month Roadmap with quarterly milestones",
    ],
    outcome: {
      headline: "A strategy your leadership will fund and your team will execute.",
      body: "You leave this engagement with the strategic foundation your CRM function has been missing, a framework your leadership accepts, KPIs your CFO trusts, an operating model your team can actually run, and a headcount plan that maps to the scale you are building toward.",
    },
    ctaNote: "Pricing on request. Engagements often begin with a CRM Audit to establish the baseline.",
  },
  {
    slug: "loyalty-strategy",
    title: "Loyalty Strategy",
    tag: "4–6 WEEKS · FIXED SCOPE · PRICING ON REQUEST",
    duration: "4–6 weeks",
    cardLine: "Loyalty as a revenue lever — not a points programme.",
    cardSummary:
      "I design or audit your loyalty strategy with behavioural framework, cohort and tier architecture, reward design, and loyalty economics. Then I show you how to operationalise it in CRM. Includes workshop and senior leadership presentation.",
    bestFor:
      "Teams designing, scaling, or rescuing a loyalty programme that needs to drive revenue, not just engagement.",
    ctaText: "Build my loyalty strategy →",
    problem: {
      headline: "You have a loyalty programme. You do not have a loyalty strategy.",
      body: [
        "Most loyalty programmes are launched fast as a product feature and never audited. They reward behaviour the business would get for free, miss the high-value cohorts that actually move revenue, and burn margin without measurable lift. Status tiers were designed three years ago. Reward catalogues grew by addition, not by design. Nobody can tell you which cohorts the programme actually moves.",
        "Loyalty done well is the most defensible revenue lever in CRM. Loyalty done badly is an expensive habit. This advisory engagement is for leaders who want senior judgement before they spend more margin and money on rewards.",
      ],
    },
    whoFor: [
      "You are designing a loyalty programme from scratch and want senior input before you commit to a structure",
      "Your existing programme has grown without strategy and needs an honest audit",
      "You are responsible for high-value cohorts: VIPs, top tiers — and want a strategy to grow and retain them",
      "You need to make the loyalty business case to your CFO and want the economics modelled properly",
      "You are a games, iGaming, fintech, or consumer leader where loyalty is the difference between flat retention and compounding revenue",
    ],
    process: [
      {
        label: "Week 1 — Loyalty Diagnostic",
        steps: [
          "Audit where loyalty currently sits in your business: programme, status, rewards, comms, points",
          "Map the cohorts driving your revenue today and the ones at risk",
          "Review what you reward, why, and whether the unit economics work",
          "Benchmark against comparable programmes in your vertical",
        ],
      },
      {
        label: "Weeks 2–3 — Strategic Loyalty Framework",
        steps: [
          "Define what loyalty is for, in your business: transactional, emotional, or both",
          "Apply the behavioural framework: status, rewards, exclusivity, experience — and which levers matter most for your cohorts",
          "Map where loyalty integrates with the rest of lifecycle — it is not a silo",
          "Design the cohort and tier model: which users sit where, how they move between tiers, what each tier earns",
        ],
      },
      {
        label: "Weeks 4–5 — Programme Design",
        steps: [
          "Tier architecture: how many tiers, the thresholds, the upgrade and downgrade mechanics",
          "Currency design where applicable: points, coins, badges, streaks, status",
          "Reward catalogue: what to offer at each tier, what costs what, what is emotional vs functional",
          "Loyalty economics: cost of rewards vs LTV uplift, cannibalisation, margin impact",
          "CRM operationalisation: the triggers, segments, journeys and comms that bring the programme to life",
          "Measurement framework: incrementality of the programme, not surface engagement metrics",
        ],
      },
      {
        label: "Week 6 — Workshop and Senior Leadership Presentation",
        steps: [
          "Workshop with your loyalty, CRM, product, and commercial leaders: walk the framework, agree the programme design",
          "Build the senior leadership and strategy deck",
          "90-minute presentation to your C-suite or VP layer, designed to secure commitment and budget",
        ],
      },
    ],
    deliverables: [
      "Loyalty Strategy Advisory Document — full framework, programme design, and economics",
      "Cohort and Tier Model",
      "Reward Catalogue and Currency Design Recommendations (if needed)",
      "Loyalty Economics Model — rewards cost vs LTV uplift per cohort",
      "CRM Operationalisation Playbook — triggers, journeys, comms",
      "Measurement and Incrementality Framework",
      "Workshop — facilitated with your loyalty / CRM / product / commercial leaders",
      "Senior Leadership Presentation — 90-minute working session with your C-suite or VPs",
    ],
    outcome: {
      headline: "A loyalty strategy that earns its margin back.",
      body: "You leave with a programme designed against your unit economics, your high-value cohorts, and the behavioural levers that actually drive retention in your category. Your leadership can see what the programme costs, what it returns, and which cohorts it moves. Your CRM team has the operating playbook to deliver it.",
    },
    ctaNote: "Pricing on request. Engagements often follow a CRM Audit or a Lifecycle Strategy engagement.",
  },
  {
    slug: "crm-technical-setup",
    title: "CRM Technical Setup",
    tag: "3–6 WEEKS · FIXED SCOPE · PRICING ON REQUEST",
    duration: "3–6 weeks",
    cardLine: "Senior advisory on the technical foundation under your CRM.",
    cardSummary:
      "Vendor-neutral advice on platform selection, data integration, event architecture, and migration planning. For teams choosing a new CRM, planning a move from an existing one, or stitching their data together to make their current stack actually work.",
    bestFor: "Leaders making a CRM platform decision they will live with for five years.",
    ctaText: "Start the technical advisory →",
    problem: {
      headline:
        "Most CRM teams are sold a platform by a sales rep, and live with the consequences for five years.",
      body: [
        "You are choosing a CRM platform, planning a migration, or stitching your data together to make your current stack actually work. The decisions you make in the next six to eight weeks will shape what your lifecycle function can do for the next five years.",
        "This is where senior, vendor-neutral judgement matters. Most CRM platforms are sold on demo, not on fit. Most data integrations are stitched together by whoever was available, not designed for the use cases that drive revenue. This advisory engagement is the senior input you should have before you sign the contract, or, if you are stuck with the wrong setup now, the structured advisory to get out of it cleanly.",
      ],
    },
    whoFor: [
      "You are choosing a CRM platform — Braze, Iterable, MoEngage, CleverTap, Customer.io, Klaviyo, Salesforce Marketing Cloud — and want senior, vendor-neutral judgement before signing",
      "You are planning a migration from one platform to another and need a senior advisor to design the move",
      "Your data lives in a warehouse and your CRM cannot use it, and you need someone to design the integration architecture",
      "Your event taxonomy is broken, inconsistent, or platform-fragmented, and your campaigns suffer for it",
      "You are deciding what to build, what to buy, and what to stitch together — and you want senior input before you commit budget",
    ],
    process: [
      {
        label: "Week 1 — Requirements and Diagnostic",
        steps: [
          "Senior interviews with your CRM, data, product, and engineering leads",
          "Audit of your current technical setup: platform, data sources, integrations, event taxonomy",
          "Document the requirements that actually matter for your use cases, scale, and roadmap",
        ],
      },
      {
        label: "Weeks 2–3 — Vendor Selection or Migration Planning (where applicable)",
        steps: [
          "Vendor scorecard across the platforms that fit your requirements",
          "Cost and TCO modelling over three years — list price vs real cost",
          "RFP design and shortlist support",
          "Negotiation guidance",
          "Migration plan if applicable — sequencing, risk assessment, parallel-run strategy, cutover, rollback",
        ],
      },
      {
        label: "Weeks 3–5 — Data and Event Architecture",
        steps: [
          "Event taxonomy design — canonical names, properties, governance",
          "Implementation guide for engineering",
          "Data warehouse to CRM integration architecture — Snowflake, BigQuery, Redshift, Databricks",
          "Reverse ETL strategy — Hightouch, Census, or in-house",
          "ML model output to CRM segment activation",
          "Third-party API integration design — payments, identity, in-app purchase platforms",
        ],
      },
      {
        label: "Week 6 — Senior Leadership Presentation",
        steps: [
          "Build the technical advisory deck with architecture diagrams and rationale",
          "Presentation to your senior leadership, designed to secure budget and engineering commitment",
        ],
      },
    ],
    deliverables: [
      "Technical Advisory Document — recommendations, architecture diagrams, rationale",
      "Vendor Scorecard and Selection Memo — where applicable",
      "Migration Plan — where applicable, with timeline, risks, and rollback strategy",
      "Data and Event Taxonomy — where applicable",
      "Integration Architecture Diagrams",
      "TCO Model — over three years",
      "Senior Leadership Presentation",
    ],
    outcome: {
      headline: "A technical foundation that will scale with the strategy.",
      body: "You leave with the technical decisions made deliberately, not reactively. Your platform fits your use cases, your data flows where it needs to, your event taxonomy is governed, and your team has the architecture diagrams they need to execute. The five-year decision is made with senior judgement, not sales-rep optimism.",
    },
    ctaNote: "Pricing on request. Free 30-minute scoping call first.",
  },
] as const satisfies readonly Service[];

/** Derived from the `services` array — add a slug there, this union updates automatically. */
export type ServiceSlug = (typeof services)[number]["slug"];

/**
 * Look up a service by slug.
 *
 * Accepts `string` (not `ServiceSlug`) because Next.js dynamic routes deliver
 * `params.slug` as a plain string. Returns `undefined` for unknown slugs so the
 * route handler can call `notFound()`. At build, `generateStaticParams` already
 * enumerates only valid slugs — so undefined is effectively unreachable in
 * production, but the route handler still defends.
 */
export const getService = (slug: string): (typeof services)[number] | undefined =>
  services.find((s) => s.slug === slug);
