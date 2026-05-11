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
 * All copy is verbatim from `JourneyAI, boutique CRM Agency.md`. British English.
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
  /** Page-tag eyebrow text, e.g. "2 WEEKS · FIXED SCOPE · PRICING ON REQUEST" */
  tag: string;
  /** Short duration phrase used in cards, e.g. "2 weeks" */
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
    slug: "crm-audit-sprint",
    title: "CRM Audit Sprint",
    tag: "2 WEEKS · FIXED SCOPE · PRICING ON REQUEST",
    duration: "2 weeks",
    cardLine: "Find out exactly what is broken and what to fix first.",
    cardSummary:
      "A structured two-week audit of your full lifecycle architecture. I review your ESP setup, campaign logic, segmentation, reactivation flows, and measurement approach. You get a written findings document and a prioritised 90-day action plan.",
    bestFor:
      "Companies who feel their CRM is running but retention is not moving. The fastest path from confusion to clarity.",
    ctaText: "Book the Audit Sprint →",
    problem: {
      headline: "Your CRM is running. Retention is not moving. You do not know why.",
      body: [
        "Your team is busy. Campaigns are going out. You have your ESP set up, segments built, welcome flows running. But retention is flat. Reactivation is not converting. You are not sure whether the problem is strategy, execution, measurement, or all three.",
        "The Audit Sprint answers that question in two weeks.",
      ],
    },
    whoFor: [
      "You are using Braze or a comparable ESP and your campaigns are live but your lifecycle impact is unclear",
      "You inherited a CRM setup and want to understand whether it is built correctly before investing more into it",
      "You are a CRM leader who wants an independent senior review before presenting to your leadership",
      "You are launching a new product and want to build the lifecycle architecture correctly from the start",
      "You have a team who can execute but need a senior practitioner to diagnose the problem first",
    ],
    process: [
      {
        label: "Week 1 — Discovery and Async Review",
        steps: [
          "60-minute kickoff call: I map your current lifecycle architecture, team setup, and goals",
          "You share ESP access (view only), campaign data, and retention metrics",
          "I audit your full lifecycle: onboarding, engagement, lapse triggers, reactivation flows",
          "I review your segmentation logic, message frequency, channel mix, and personalisation depth",
          "I identify your top 3 to 5 gaps — ranked by revenue impact vs. implementation effort",
        ],
      },
      {
        label: "Week 2 — Analysis and Readout",
        steps: [
          "I build the findings document: what is working, what is broken, what is missing entirely",
          "90-minute live readout: I walk you through findings, you ask everything",
          "I prioritise the fix list: what to do in 30 days, 60 days, and 90 days",
          "You receive the written action plan your team can execute immediately",
        ],
      },
    ],
    deliverables: [
      "Lifecycle Architecture Map — visual overview of your current state vs. best practice",
      "Gap Analysis — top 3 to 5 gaps ranked by revenue impact and implementation effort",
      "90-Day Action Plan — prioritised fix list with concrete next steps per gap",
      "Reactivation Benchmark — how your lapsed user approach compares to what works at scale",
      "30-minute follow-up call — 4 weeks after delivery to check execution progress",
    ],
    outcome: {
      headline: "You know what is broken. Your team knows what to do next.",
      body: "You walk away with complete clarity on where your lifecycle is underperforming and why. Not a vague list of best practices — a specific, prioritised action plan written for your setup, your team, and your product.",
    },
  },
  {
    slug: "reactivation-strategy-build",
    title: "Reactivation Strategy Build",
    tag: "3 WEEKS · FIXED SCOPE · PRICING ON REQUEST",
    duration: "3 weeks",
    cardLine: "A complete reactivation system designed for your product and your users.",
    cardSummary:
      "I design your full reactivation architecture: user segmentation by motivational archetype, messaging framework per segment, channel blueprint, economy-safe incentive design, and a measurement framework with proper holdout methodology.",
    bestFor:
      "Companies with significant lapsed user bases who have tried reactivation internally and hit a ceiling.",
    ctaText: "Build my reactivation system →",
    problem: {
      headline: "You have tried win-back campaigns. They are not working.",
      body: [
        "You have run reactivation emails, push notifications, in-app prompts. They either convert poorly or they bring users back for 48 hours before churning again. You suspect the issue is deeper than copy or timing.",
        "You are right. The problem is that you are treating reactivation as a broadcast problem. It is a motivational one. Users lapse for different reasons and come back for different reasons. A single win-back campaign treats all of them the same — and that is why it does not work.",
      ],
    },
    whoFor: [
      "You have a significant lapsed user base and reactivation is an explicit team priority",
      "You have tried reactivation internally and hit a ceiling on conversion or retention quality",
      "You have an ESP active and a CRM team who can execute — you need the strategy and the blueprint",
      "You want a system built around your product economics and user behaviour — not a template",
      "You need someone who can design the system and work with your team to implement it",
    ],
    process: [
      {
        label: "Week 1 — User Motivation Analysis",
        steps: [
          "Map your lapsed user segments by tenure, last engagement type, and exit behaviour",
          "Identify motivational archetypes: what brought each segment in, what made them leave",
          "Review your current reactivation triggers, timing windows, and incentive structure",
          "Audit your product economics — what you can and cannot offer without damaging monetisation or loyalty",
        ],
      },
      {
        label: "Week 2 — System Design",
        steps: [
          "Design the reactivation segmentation model: who gets what, when, and why",
          "Build the messaging framework: subject lines, push copy, and in-app hook per segment",
          "Design the incentive structure: how to personalise rewards without training bad behaviour",
          "Map the full channel blueprint: entry criteria, branching logic, exit conditions",
        ],
      },
      {
        label: "Week 3 — Handoff and Enablement",
        steps: [
          "Live build review: walk your team through the full blueprint and implementation logic",
          "Define your measurement framework: what metrics prove this is working",
          "Set holdout methodology — how to measure true incrementality",
          "60-day check-in included: review early results and adjust",
        ],
      },
    ],
    deliverables: [
      "Lapsed User Segmentation Model — segment definitions, size estimates, priority ranking",
      "Reactivation Messaging Framework — copy templates per segment across push, email, and in-app",
      "Channel Blueprint — full flow structure ready for your team to build in your ESP",
      "Incentive Design Guide — what to offer, when, and how to avoid product economy damage",
      "Measurement Framework — KPIs, holdout setup, success thresholds",
      "60-day async check-in — review early data and course-correct",
    ],
    outcome: {
      headline: "A reactivation system designed around user motivation. Ready to build.",
      body: "Your team receives a complete reactivation architecture built for your product — segmentation model, messaging framework, channel blueprint, and measurement plan. I can design it end to end or build it collaboratively with your team. Either way, the output is the same: a system your team can execute, not a slide deck to file away.",
    },
  },
  {
    slug: "crm-strategy-workshop",
    title: "CRM Strategy Workshop",
    tag: "1 DAY · UP TO 8 PARTICIPANTS · ON-SITE OR REMOTE · PRICING ON REQUEST",
    duration: "1 day",
    cardLine: "Your whole team aligned on lifecycle strategy and what good looks like. One day.",
    cardSummary:
      "A structured full-day session covering lifecycle architecture, reactivation methodology, CRM measurement, and a live roadmap prioritisation exercise. Your team leaves with a shared framework and a concrete 90-day plan with owners and success metrics.",
    bestFor:
      "CRM and growth teams who are technically capable but misaligned on strategy and priorities.",
    ctaText: "Book the Workshop →",
    problem: {
      headline:
        "Your team knows how to run campaigns. They do not agree on what to build — or why.",
      body: [
        "The campaigns are going out. The team is busy. But ask what the lifecycle strategy is and everyone gives a different answer. The roadmap is a list of campaigns, not a coherent lifecycle architecture. Strategy conversations turn into debates about tactics. Nobody is quite sure what success looks like.",
        "The Workshop fixes that in a day.",
      ],
    },
    whoFor: [
      "Your CRM team is technically capable but misaligned on strategy and priorities",
      "You are onboarding new team members and want to establish a shared lifecycle framework",
      "You have a new product launching and want lifecycle thinking built in from the start",
      "You are a CRM or growth leader who wants to upskill your team with methodology built at scale",
      "You want an external senior practitioner to facilitate the conversation your team has been avoiding",
    ],
    process: [
      {
        label: "Pre-Workshop — One Week Before",
        steps: [
          "30-minute briefing call with the team lead to understand current state and blockers",
          "Pre-read sent to participants: lifecycle framework, case study excerpt, three questions to prepare",
          "I review your current ESP setup and retention data in advance",
        ],
      },
      {
        label: "Workshop Day — Six Hours",
        steps: [
          "Session 1 (90 min) — Lifecycle Architecture: what a best-in-class user journey looks like and how yours compares",
          "Session 2 (90 min) — Reactivation Deep Dive: motivational segmentation, incentive design, measurement without clean holdouts",
          "Session 3 (60 min) — Measurement and Attribution: how to prove CRM impact to your leadership",
          "Session 4 (90 min) — Your Roadmap: live prioritisation session, team aligns on top 5 lifecycle initiatives",
          "Closing (30 min) — Q&A, owner assignment, 90-day commitment",
        ],
      },
    ],
    deliverables: [
      "Workshop Deck — full slide deck yours to keep and share internally",
      "Lifecycle Scorecard — how your current setup scores across 12 lifecycle dimensions",
      "Prioritised Roadmap — top 5 initiatives with owner, timeline, and success metric",
      "Reactivation Playbook — 10-page reference guide based on methodology built at scale",
      "2-week async follow-up — answer questions as your team starts executing",
    ],
    outcome: {
      headline: "Your team leaves aligned and with a concrete roadmap.",
      body: "No more strategy debates. No more campaigns without context. Your team understands the lifecycle architecture, agrees on the priorities, and has a 90-day plan with owners and success metrics. Execution starts the next day.",
    },
    ctaNote: "Travel costs added for on-site engagements outside Barcelona.",
  },
  {
    slug: "fractional-crm-advisor",
    title: "Fractional CRM Advisor",
    tag: "3-MONTH MINIMUM · ONGOING · PRICING ON REQUEST",
    duration: "3-month minimum",
    cardLine: "A senior CRM brain embedded in your team on an ongoing basis.",
    cardSummary:
      "Four strategy sessions per month, async access for Braze questions and campaign reviews, monthly lifecycle health report, and ongoing roadmap support. I sit in your corner as your team builds and executes.",
    bestFor:
      "Companies who know their gaps and need a senior practitioner to hold the strategy while their team executes.",
    ctaText: "Start the conversation →",
    problem: {
      headline: "You have a CRM team. You do not have a senior lifecycle practitioner in the room.",
      body: [
        "Your team can execute. They know the tools. They send campaigns. But when the big strategic questions come up — how do we architect this lifecycle, what does this reactivation system actually need to do, is this measurement approach telling us the truth — there is no senior practitioner to answer them.",
        "Hiring one takes months and costs significantly more than this. I can be in your corner in two weeks.",
      ],
    },
    whoFor: [
      "You have completed a Journey AI audit or already know your gaps and need ongoing strategic support as you execute",
      "You are a growth or product leader who owns CRM/Growth but does not have the specialist depth to make lifecycle architecture decisions confidently",
      "You want a practitioner who challenges your thinking, unblocks your team, and tells you when you are about to make an expensive mistake",
      "You need help presenting CRM impact to leadership in language they understand",
      "You want to scale your CRM capability without scaling your headcount",
    ],
    process: [
      {
        label: "Month 1 — Orient and Align",
        steps: [
          "Condensed lifecycle audit to understand where you are starting from",
          "Align on 90-day roadmap and top priorities",
          "Weekly 60-minute strategy session with your CRM lead or team",
          "Async availability for ESP questions, flow reviews, and campaign feedback",
        ],
      },
      {
        label: "Months 2 and 3 — Execute and Iterate",
        steps: [
          "Weekly sessions: review what shipped, unblock what is stuck, challenge what is planned",
          "Live flow reviews before major campaigns or lifecycle changes go live",
          "Roadmap refinement based on early data",
          "Stakeholder preparation: help you present CRM impact to leadership",
          "On-demand async review of briefs, copy, segmentation logic, and measurement plans",
        ],
      },
    ],
    deliverables: [
      "4 × 60-minute strategy sessions per month (video call)",
      "Async access via Slack or email — responses within 24 hours on working days",
      "Monthly lifecycle health report — what moved, what did not, what is next",
      "Flow and campaign reviews — async feedback before anything goes live",
      "Stakeholder deck support — quarterly if needed",
      "End-of-engagement summary — what was built, what changed, what to do next",
    ],
    outcome: {
      headline: "Your team executes faster. CRM becomes a measurable growth lever.",
      body: "With a senior practitioner in your corner, your team stops second-guessing strategy decisions and starts executing with confidence. You stop making expensive lifecycle mistakes. You have someone who has done this at scale telling you what works before you build it.",
    },
    ctaNote: "Engagements often begin with a CRM Audit Sprint to establish the baseline.",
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
