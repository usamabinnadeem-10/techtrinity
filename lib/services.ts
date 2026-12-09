import {
  BUYER_FAQ,
  EMPLOYMENT_WORK_LABEL,
  ENGAGEMENT_STEPS,
  LAUNCH_SUPPORT_COPY,
  type FaqItem,
  type ServiceIntent,
} from "@/lib/offer";

export type ServiceMeta = {
  label: string;
  value: string;
};

export type ProcessStep = {
  num: string;
  title: string;
  description: string;
  /** Optional cost marker, e.g. "Free" / "Paid, if needed". */
  cost?: string;
};

export type ProcessBlock = {
  label: string;
  headingLead: string;
  headingTail: string;
  steps: ProcessStep[];
};

export type CalloutBlock = {
  label: string;
  title: string;
  body: string;
  link?: { href: string; label: string };
};

export type Capability = {
  title: string;
  scope: string;
  humanBoundary: string;
  measurement: string;
};

export type CapabilityBlock = {
  label: string;
  headingLead: string;
  headingTail: string;
  note: string;
  items: Capability[];
};

export type DetailListBlock = {
  label: string;
  title: string;
  intro?: string;
  items: { title: string; body: string }[];
};

export type RelatedWorkBlock = {
  label: string;
  title: string;
  intro: string;
  items: { title: string; href: string; description: string }[];
};

/** The three service lines, in the order the business leads with them. */
export type ServicePillar = "ai" | "development" | "staff";

export type PillarInfo = {
  id: ServicePillar;
  num: string;
  /** Anchor on /services. */
  anchor: string;
  title: string;
  headlineLead: string;
  headlineTail: string;
  summary: string;
  /** Short bullet points shown on the homepage overview. */
  points: string[];
  /** Where the pillar's "learn more" link goes. */
  href: string;
};

export const PILLARS: PillarInfo[] = [
  {
    id: "ai",
    num: "01",
    anchor: "ai-automation",
    title: "AI & Automation",
    headlineLead: "AI agents and automations",
    headlineTail: "that take work off your team.",
    summary:
      "Our main focus. We find the repetitive work between your tools, then design, build, and run the AI agents and automations that handle it, with a person in the loop where it matters.",
    points: [
      "AI agents for enquiries, support, and routine requests",
      "Document and data-entry automation",
      "Workflow automation across the tools you already use",
      "Automated reporting and internal assistants",
    ],
    href: "/services/ai-workflow-automation",
  },
  {
    id: "development",
    num: "02",
    anchor: "development",
    title: "Development",
    headlineLead: "Custom software,",
    headlineTail: "built to last.",
    summary:
      "When the job needs real software, we build it: custom internal tools and business systems, MVPs, business websites, and audits of systems you already run.",
    points: [
      "Custom software and internal tools",
      "MVPs for B2B products",
      "Business websites",
      "Existing system audits",
    ],
    href: "/services/product-sprint",
  },
  {
    id: "staff",
    num: "03",
    anchor: "staff-augmentation",
    title: "Staff Augmentation",
    headlineLead: "Senior engineers",
    headlineTail: "inside your team.",
    summary:
      "Add experienced full-stack and AI engineers to your own team, working in your tools and processes, for as long as you need the extra capacity.",
    points: [
      "Full-stack engineers (React, Next.js, Node.js, Django)",
      "AI and automation engineers",
      "Work in your tools, rituals, and codebase",
      "Scale up or down as your roadmap changes",
    ],
    href: "/services/staff-augmentation",
  },
];

export type ServiceCard = {
  description: string;
  timeline: string;
};

export type ServiceDetail = {
  slug: string;
  num: string;
  pillar: ServicePillar;
  /** Lead service of its pillar: shown larger on the Services index. */
  featured?: boolean;
  title: string;
  /**
   * Page <title>. A plain string is run through the root "%s | TechTrinity"
   * template; `{ absolute }` is used verbatim when the brief gives a full title.
   */
  metaTitle?: string | { absolute: string };
  headlineLead: string;
  headlineTail: string;
  /** Allowlisted `?service=` value for the contact form. */
  intent: ServiceIntent;
  card: ServiceCard;
  meta: ServiceMeta[];
  overview: string[];
  includedLabel?: string;
  included: string[];
  notIncluded: string[];
  /** Short note shown under the scope lists (e.g. launch-support terms). */
  scopeNote?: string;
  capabilities?: CapabilityBlock;
  process?: ProcessBlock;
  detailBlocks?: DetailListBlock[];
  callout?: CalloutBlock;
  relatedWork?: RelatedWorkBlock;
  idealFor: string;
  /** Subset of BUYER_FAQ ids to answer on this page. */
  faqIds?: string[];
  ctaPrompt: string;
  /** Label for the per-service message CTA. */
  ctaLabel: string;
  /** Which CTA leads: book a call or send a message. */
  ctaPrimary: "book" | "message";
  ctaBody?: string;
};

/** Canonical buying process, shown on build engagement pages. */
const ENGAGEMENT_PROCESS: ProcessBlock = {
  label: "How It Works",
  headingLead: "From first call",
  headingTail: "to work that’s live.",
  steps: ENGAGEMENT_STEPS.map(({ num, title, description, cost }) => ({
    num,
    title,
    description,
    cost,
  })),
};

export const SERVICE_DETAILS: ServiceDetail[] = [
  // ── 01 · AI & Automation (main focus) ──────────────────────────────────
  {
    slug: "ai-workflow-automation",
    num: "01",
    pillar: "ai",
    featured: true,
    title: "AI & Automation",
    metaTitle: { absolute: "AI Automation & AI Agent Development | TechTrinity" },
    headlineLead: "AI agents and automations",
    headlineTail: "that take work off your team.",
    intent: "ai-automation",
    card: {
      description:
        "We find the repetitive work between your tools — enquiries, documents, data entry, routine requests, reporting — and build the AI agents and automations that handle it, with human approval where it matters.",
      timeline: "Scoped per workflow",
    },
    meta: [
      { label: "Running costs", value: "Discussed separately" },
      { label: "Best for", value: "Repetitive, high-volume work" },
    ],
    overview: [
      "Most teams lose hours every week to work that follows the same pattern: reading and routing enquiries, copying details out of documents, answering the same questions, updating one system from another, and assembling the same reports.",
      "We design, build, and run AI agents and automations that take on that work. We connect them to the tools you already use, agree what they may do on their own and what needs a person’s approval, and measure how they perform on your real work.",
      "Where a standard integration or a simple rule-based automation does the job reliably, we recommend that instead. AI is only worth its added complexity and running cost when it improves the work enough to justify them.",
    ],
    included: [
      "Assessment of the workflow, data, and system access involved",
      "A clear line between what is automated and what needs human approval",
      "AI agents, automations, and integrations with your tools, as scoped",
      "Testing on representative real examples before any live use",
      "A pilot with staff reviewing the output",
      "Logging, failure handling, and monitoring, as scoped",
      "Handover, documentation, and two weeks of launch support",
    ],
    notIncluded: [
      "Unreviewed decisions on prices, commitments, or anything staff should approve",
      "Model, API, and platform usage fees — third-party operating costs, discussed separately",
      "Connections to platforms or accounts that don’t offer the access required",
      "Guaranteed savings or accuracy figures",
    ],
    scopeNote: LAUNCH_SUPPORT_COPY,
    capabilities: {
      label: "What We Automate",
      headingLead: "Six places AI and automation",
      headingTail: "usually pay off first.",
      note: "These are illustrative examples of what can be scoped — not deployed case studies. Feasibility depends on your data, platform access, and the integrations your systems offer.",
      items: [
        {
          title: "Lead & enquiry handling",
          scope:
            "Read incoming enquiries, collect missing details, qualify, and route them to the right person or CRM stage.",
          humanBoundary: "Staff handle exceptions and commercial commitments.",
          measurement: "Response time, routing accuracy, completeness.",
        },
        {
          title: "Document processing",
          scope:
            "Extract data from invoices, forms, orders, and contracts, and enter it into the right system.",
          humanBoundary:
            "Low-confidence fields are flagged for a person to confirm.",
          measurement: "Correction rate and processing time.",
        },
        {
          title: "Customer support assistance",
          scope:
            "Answer routine questions from your own knowledge base and records, and draft replies for the rest.",
          humanBoundary:
            "Uncertain, sensitive, or account-changing requests go to a person.",
          measurement: "Correct resolution and escalation rates.",
        },
        {
          title: "Workflow automation",
          scope:
            "Keep your tools in sync — move data, trigger follow-ups, and update records across systems automatically.",
          humanBoundary: "Approval steps stay wherever your process needs them.",
          measurement: "Manual steps removed, error rate.",
        },
        {
          title: "Reporting automation",
          scope:
            "Pull numbers from several systems, reconcile them, and deliver the report or summary on a schedule.",
          humanBoundary: "Owners of the numbers sign off on definitions.",
          measurement: "Hours saved and report accuracy.",
        },
        {
          title: "Internal assistants",
          scope:
            "Let your team ask questions of your documents, policies, and data in plain language.",
          humanBoundary: "Answers cite their sources; access follows permissions.",
          measurement: "Answer accuracy and adoption.",
        },
      ],
    },
    process: {
      label: "The Process",
      headingLead: "Tested on your examples",
      headingTail: "before it goes live.",
      steps: [
        {
          num: "01",
          title: "Assess data & access",
          description:
            "We look at the workflow, the data it relies on, and what your systems and platforms actually allow us to connect to.",
        },
        {
          num: "02",
          title: "Test on examples",
          description:
            "We run the approach against representative real examples and agree what good output looks like.",
        },
        {
          num: "03",
          title: "Pilot with review",
          description:
            "A limited pilot where staff review the output, handle exceptions, and approve anything that needs a person.",
        },
        {
          num: "04",
          title: "Measure & expand",
          description:
            "We track the agreed measures, adjust the boundaries, and decide together what to automate next.",
        },
      ],
    },
    detailBlocks: [
      {
        label: "Implementation",
        title: "Built in to every automation.",
        intro:
          "These are part of the implementation scope, agreed before work begins.",
        items: [
          {
            title: "Permissions",
            body: "The automation gets only the access it needs, in the systems it touches, agreed up front.",
          },
          {
            title: "Traceable actions",
            body: "Lookups, drafts, and routed messages are logged so staff can see what happened and why.",
          },
          {
            title: "Failure handling",
            body: "When information is missing, conflicting, or uncertain, the workflow hands over to a person rather than guessing.",
          },
          {
            title: "Monitoring",
            body: "The agreed measures are tracked during the pilot and after launch, so problems surface early.",
          },
          {
            title: "Platform access",
            body: "Messaging channels, inboxes, and business systems differ in what they allow. We confirm what your platforms and accounts can connect to before committing to a design.",
          },
        ],
      },
    ],
    idealFor:
      "Teams with recurring, well-understood work — enquiries, documents, support requests, data entry, reporting — that has a clear owner and enough real examples to test against.",
    faqIds: ["where-to-start", "need-ai", "control", "existing-software"],
    ctaPrompt: "Have repetitive work worth automating?",
    ctaLabel: "Discuss an Automation",
    ctaPrimary: "book",
    ctaBody:
      "Tell us about the work and the tools involved. We’ll tell you plainly whether AI, a standard integration, or no change at all is the better fit.",
  },
  {
    slug: "workflow-assessment",
    num: "02",
    pillar: "ai",
    title: "Automation Assessment",
    metaTitle: "AI & Automation Assessment",
    headlineLead: "Find where AI and automation",
    headlineTail: "will actually pay off.",
    intent: "workflow-assessment",
    card: {
      description:
        "You know your team spends too long on manual work, but not which parts to automate first. We map the work, measure it with the data you have, and give you a prioritised plan.",
      timeline: "Paid · scoped separately",
    },
    meta: [
      { label: "Engagement", value: "Paid, separately scoped" },
      { label: "Best for", value: "Teams deciding where to start" },
    ],
    overview: [
      "When manual work is clearly costing time but it isn’t obvious what to automate first — or whether AI is the right tool at all — an Automation Assessment gives you the facts before you commit to a build.",
      "It is a paid, separately scoped engagement, recommended only when discovery is actually needed. If you already know which task you want automated, we can review it and move straight to a proposal instead.",
      "We map the work with the people who do it, look at the systems and data involved, and recommend the most practical next step for each opportunity — an AI agent, a simpler automation, a tool you already own, or no change at all.",
    ],
    includedLabel: "Deliverables",
    included: [
      "A map of the processes reviewed, as they run today",
      "A time-and-effort baseline, using the data you have available",
      "Dependencies — the systems, data, and people each process relies on",
      "A prioritised list of automation opportunities, with the right tool for each",
      "Proposed acceptance criteria for the first automation",
      "Implementation options, with their trade-offs and running costs",
    ],
    notIncluded: [
      "Building the recommended automations — that is scoped and quoted separately",
      "A technical review of existing code — that’s the Existing System Audit",
      "Guaranteed savings or return-on-investment figures",
    ],
    process: ENGAGEMENT_PROCESS,
    callout: {
      label: "Your Findings",
      title: "Use them with or without us.",
      body: "The findings are yours. Use them to brief an internal team, configure tools you already own, or commission the work from anyone. You are not obliged to have us build what we recommend.",
    },
    idealFor:
      "Founders, owners, and operations leaders who know manual work is costing their team, but aren’t yet sure what to automate first or whether AI is the answer.",
    faqIds: ["where-to-start", "need-ai"],
    ctaPrompt: "Not sure what to automate first?",
    ctaLabel: "Discuss an Assessment",
    ctaPrimary: "message",
    ctaBody:
      "Tell us where your team’s time goes. We’ll tell you whether an assessment is worth it, or whether you can go straight to a first automation.",
  },
  {
    slug: "growth-retainer",
    num: "03",
    pillar: "ai",
    title: "Ongoing Support & Improvements",
    metaTitle: "Ongoing Automation & Software Support",
    headlineLead: "Ongoing Support",
    headlineTail: "& Improvements.",
    intent: "support",
    card: {
      description:
        "For automations and software your team relies on. We monitor, fix, and improve them every month, and add the next automation when it’s justified — from the same team.",
      timeline: "3-month minimum",
    },
    meta: [
      { label: "Minimum", value: "3 months" },
      { label: "Best for", value: "Live automations and systems" },
    ],
    overview: [
      "Your automations and software are live and your team relies on them. But the business keeps changing — new tools, new processes, new edge cases, and models and platforms that change underneath you.",
      "Ongoing Support & Improvements gives you a team that already understands your setup and keeps it working and improving month after month, without the cost and delay of hiring or re-explaining everything to someone new.",
    ],
    included: [
      "A set block of engineering time every month",
      "Monitoring and tuning of live automations",
      "New automations, features, and improvements as your needs change",
      "Fixes and performance work, prioritised within your monthly time",
      "A weekly check-in call",
      "Day-to-day access over chat or email",
      "A short monthly summary of what got done",
    ],
    notIncluded: [
      "Major new builds (we can add them as a scoped extra)",
      "Model, API, and platform usage fees",
      "24/7 on-call or emergency cover",
      "Guaranteed uptime or unlimited fixes",
    ],
    callout: {
      label: "Minimum Commitment",
      title: "Three months, then monthly.",
      body: "Keeping automations and software fitting your business takes continuity, not a one-month dip-in. We ask for three months to start; after that it runs monthly, with 30 days' notice to stop whenever you need.",
    },
    idealFor:
      "Teams with live automations or software who want them to keep working and improving as the business grows — without hiring a full-time engineer or starting over with someone new each time.",
    faqIds: ["after-launch"],
    ctaPrompt: "Already live and ready to keep improving?",
    ctaLabel: "Discuss Ongoing Support",
    ctaPrimary: "book",
  },

  // ── 02 · Development ───────────────────────────────────────────────────
  {
    slug: "product-sprint",
    num: "04",
    pillar: "development",
    featured: true,
    title: "Custom Software Development",
    metaTitle: "Custom Software Development",
    headlineLead: "Custom software,",
    headlineTail: "built around how you work.",
    intent: "development",
    card: {
      description:
        "Internal tools and business systems built around your workflow — delivered in agreed phases, connected to the tools you already use, and ready for AI where it helps.",
      timeline: "8–16 weeks",
    },
    meta: [
      { label: "Timeline", value: "8–16 weeks" },
      { label: "Best for", value: "Several connected workflows" },
    ],
    overview: [
      "Your team is running important work across spreadsheets, email, disconnected SaaS tools, and a few things only one person knows how to do — and no off-the-shelf product fits closely enough.",
      "We bring that patchwork into one focused system built around how your business already works — delivered in agreed phases, so you don’t have to replace everything at once. We map the process first, design and approve the key user journeys before building each phase, build it, and support the launch.",
      "Because we also build AI and automation, the system is designed from the start to connect to the automations that make sense for you — now or later.",
    ],
    included: [
      "Discovery and scoping — we map how the work runs today (1–2 weeks)",
      "Delivery in agreed phases, starting with the workflow that matters most",
      "Key user journeys designed and approved before each phase is built",
      "A fast web app your team uses in a browser — nothing to install",
      "Secure logins with the right level of access for each person",
      "Integrations with the tools you already use, as scoped",
      "Hosting, backups, deployment, and handover",
      "Two weeks of support after launch while your team settles in",
    ],
    notIncluded: [
      "Ongoing changes after launch — that's Ongoing Support & Improvements",
      "Third-party costs like hosting fees, subscriptions, or paid integrations",
      "Marketing, SEO, or content",
      "Mobile apps, unless we scope one in separately",
    ],
    scopeNote: LAUNCH_SUPPORT_COPY,
    process: ENGAGEMENT_PROCESS,
    callout: {
      label: "Delivered In Phases",
      title: "You don’t have to replace everything at once.",
      body: "We agree the phases up front, starting with the workflow that costs you most. Each phase has clear scope and agreed milestones, and changes are approved before additional work begins — so the system can grow as it proves its value.",
    },
    relatedWork: {
      label: "Founder’s own product",
      title: "Software we run ourselves.",
      intro:
        "Our founder built and still maintains TappyIO, a production ERP for his family’s wholesale business. It is the clearest example of how we build software for daily use.",
      items: [
        {
          title: "TappyIO",
          href: "/work/tappyio",
          description:
            "A multi-branch ERP for purchasing, sales, inventory, and financial reporting, in daily production use.",
        },
      ],
    },
    idealFor:
      "Businesses whose operations have outgrown spreadsheets, aging tools, or disconnected SaaS — and who want one system built properly, in phases, around how the team actually works.",
    faqIds: ["existing-software", "ownership", "after-launch"],
    ctaPrompt: "Ready to replace the spreadsheet patchwork?",
    ctaLabel: "Discuss a Custom Build",
    ctaPrimary: "book",
  },
  {
    slug: "build-only",
    num: "05",
    pillar: "development",
    title: "Defined Workflow Build",
    metaTitle: "Defined Workflow Software Build",
    headlineLead: "Defined Workflow",
    headlineTail: "Build.",
    intent: "development",
    card: {
      description:
        "You can already describe the tool you need. We review your specification, agree the scope, and build that one system — clean, fast, and ready for daily use.",
      timeline: "6–12 weeks",
    },
    meta: [
      { label: "Timeline", value: "6–12 weeks" },
      { label: "Best for", value: "One defined system" },
    ],
    overview: [
      "Sometimes you already know exactly what needs to be built: an internal dashboard, a booking or approval workflow, a client portal, a reporting tool, or another specific part of how your business runs.",
      "Defined Workflow Build is for one clearly scoped system. If you have an adequate specification, we review it and move to a proposal — no paid discovery required. Then we build it cleanly, connect it where needed, and put it into your team’s hands.",
    ],
    included: [
      "An agreed workflow and its boundaries, confirmed in a scope review",
      "The interface design your team needs, with key user journeys approved before building",
      "A fast web app your team uses in a browser",
      "Secure logins with the right level of access for each person",
      "Connections to the other tools you already use, where scoped",
      "Acceptance checks with the people who will use it",
      "Hosting, backups, deployment, and handover",
      "Two weeks of launch support",
    ],
    notIncluded: [
      "Investigating work that still has open questions — that’s the Automation Assessment",
      "Changes to the agreed scope — these are quoted and approved before additional work begins",
      "Third-party costs like hosting fees or paid integrations",
      "Mobile apps, unless we scope one in separately",
    ],
    scopeNote: LAUNCH_SUPPORT_COPY,
    process: ENGAGEMENT_PROCESS,
    callout: {
      label: "Requirement",
      title: "A clearly defined workflow.",
      body: "This service works when the workflow is already understood. If the process still has open questions, hidden edge cases, or teams that disagree on how it should work, we’ll say so and recommend starting with an assessment. Its findings are yours to use whether or not you go on to commission the build.",
      link: {
        href: "/services/workflow-assessment",
        label: "About the assessment",
      },
    },
    idealFor:
      "Teams who can clearly describe one tool or workflow that needs to be built or replaced — and have enough of a specification to move from a scope review straight to a proposal.",
    faqIds: ["existing-software", "ownership"],
    ctaPrompt: "Know the exact tool you need?",
    ctaLabel: "Describe Your Workflow",
    ctaPrimary: "book",
  },
  {
    slug: "mvp-development",
    num: "06",
    pillar: "development",
    title: "MVP Development",
    metaTitle: { absolute: "MVP Design & Development | TechTrinity" },
    headlineLead: "Build the first version",
    headlineTail: "your customers can actually use.",
    intent: "mvp",
    card: {
      description:
        "For B2B founders with a validated problem — key journeys, interface design, and a focused first release, with AI features where they add real value.",
      timeline: "Bounded first release",
    },
    meta: [
      { label: "Best for", value: "B2B product founders" },
      { label: "Approach", value: "A bounded first release" },
    ],
    overview: [
      "We help B2B founders turn a validated problem into a focused first product—from key user journeys and interface design to development, launch, and the next round of improvements.",
      "This is for founders who have already done the work of understanding a problem — through customer conversations, pilots, or an existing manual service — and now need a first version real users can rely on.",
      "We keep the first release deliberately narrow: the core use case, done properly, with room to grow. We don’t promise product-market fit, funding, traction, or a fixed launch date for every product — those depend on your market, your customers, and the scope we agree.",
    ],
    included: [
      "Discovery and selection of the core use case for the first release",
      "A UI/UX prototype of the key user journeys, approved before building",
      "A bounded first release, built on established technology",
      "AI features, accounts, permissions, and integrations, as scoped",
      "Deployment and hosting setup",
      "Handover of agreed code, documentation, and access",
      "Two weeks of launch support",
      "Later improvements, scoped as separate phases",
    ],
    notIncluded: [
      "Validating demand or finding customers for you",
      "Marketing, fundraising material, or growth campaigns",
      "Native mobile apps, unless scoped in separately",
      "Third-party costs like hosting, SaaS subscriptions, or paid APIs",
    ],
    scopeNote: LAUNCH_SUPPORT_COPY,
    detailBlocks: [
      {
        label: "Before We Start",
        title: "What we look for in a product engagement.",
        items: [
          {
            title: "Customer access",
            body: "You can put us in front of the people who will use the product, or share what they’ve told you.",
          },
          {
            title: "Evidence of demand",
            body: "Interviews, pilots, pre-orders, or a manual version of the service show the problem is real.",
          },
          {
            title: "A clear product owner",
            body: "One person can make decisions about scope and priorities, and is available to make them.",
          },
          {
            title: "An allocated budget",
            body: "Funding for the first release is set aside, with room for the improvements that follow.",
          },
        ],
      },
    ],
    relatedWork: {
      label: EMPLOYMENT_WORK_LABEL,
      title: "Relevant engineering experience.",
      intro:
        "Our founder, Usama Nadeem, contributed engineering work to these products at other companies. They are not MVPs built by TechTrinity; they show the kind of product engineering he brings to a first release.",
      items: [
        {
          title: "Canonical Academy",
          href: "/work/canonical-academy",
          description:
            "In-house engineering on Canonical’s certification platform — exam purchase, scheduling, and credential issuance.",
        },
        {
          title: "Xenia",
          href: "/work/xenia",
          description:
            "Full-stack engineering on a frontline operations platform for checklists and team workflows.",
        },
        {
          title: "Hirecinch",
          href: "/work/hirecinch",
          description:
            "Lead development on a hiring platform that moved recruiting from spreadsheets to a shared candidate pipeline.",
        },
      ],
    },
    idealFor:
      "B2B founders with a validated problem, access to customers, and a budget set aside for a focused first release — who want a small senior team to design and build it.",
    faqIds: ["ownership", "after-launch"],
    ctaPrompt: "Have a validated problem to build for?",
    ctaLabel: "Discuss Your Product",
    ctaPrimary: "message",
    ctaBody:
      "Tell us who the product is for, what you’ve learned from them so far, and what the first release needs to do.",
  },
  {
    slug: "business-websites",
    num: "07",
    pillar: "development",
    title: "Business Websites",
    metaTitle: {
      absolute: "Business Website Design & Development | TechTrinity",
    },
    headlineLead: "A website that gives customers",
    headlineTail: "a clear next step.",
    intent: "website",
    card: {
      description:
        "For established businesses — a clear, mobile-friendly site with enquiries connected to your sales process.",
      timeline: "Launch scope agreed up front",
    },
    meta: [
      { label: "Best for", value: "Established businesses" },
      { label: "Focus", value: "Enquiries into sales" },
    ],
    overview: [
      "We design and build business websites that explain your offer, work well on mobile, and connect enquiries to your sales process.",
      "We start from the enquiries you want and the questions customers ask before they get in touch, then structure the site so each page leads somewhere useful.",
      "Launch scope is the site itself — structure, design, build, and the enquiry path. Ongoing content, advertising, and SEO campaigns are separate work. We don’t promise search rankings or lead volumes; we build a sound foundation and set up the measurement to see what it does.",
    ],
    included: [
      "Information architecture and page structure",
      "UI/UX design, approved before building",
      "Responsive implementation that works well on mobile",
      "Editable content, where scoped",
      "Enquiry capture forms",
      "CRM or inbox connections, as scoped",
      "Basic technical SEO — metadata, sitemap, and page-speed foundations",
      "Measurement setup that respects visitor consent",
      "Two weeks of launch support",
    ],
    notIncluded: [
      "Copywriting and photography, unless scoped in",
      "Ongoing content, advertising, or SEO campaigns",
      "Guaranteed search rankings, traffic, or leads",
      "Third-party costs like hosting, domains, or CRM subscriptions",
    ],
    scopeNote: LAUNCH_SUPPORT_COPY,
    detailBlocks: [
      {
        label: "Your Part",
        title: "What we’ll need from you.",
        items: [
          {
            title: "Copy",
            body: "The facts about your business and offer. We can structure and edit them; original copywriting is scoped separately.",
          },
          {
            title: "Photography",
            body: "Real photos of your team, products, or premises — or a budget for a shoot. We don’t use stock images to stand in for your business.",
          },
          {
            title: "Approvals",
            body: "A named person who can review and approve structure, design, and content at each stage.",
          },
          {
            title: "Accounts",
            body: "Access to your domain, hosting, and CRM accounts — ideally held in your business’s name, so you retain control.",
          },
        ],
      },
    ],
    idealFor:
      "Established businesses whose website doesn’t explain what they do, or doesn’t connect enquiries to their sales process — and who can supply the content and approvals the project needs.",
    faqIds: ["ownership", "after-launch"],
    ctaPrompt: "Ready for a site that leads somewhere?",
    ctaLabel: "Discuss Your Website",
    ctaPrimary: "message",
    ctaBody:
      "Tell us about your business, who your customers are, and what should happen when they get in touch.",
  },
  {
    slug: "technical-audit",
    num: "08",
    pillar: "development",
    title: "Existing System Audit",
    metaTitle: "Existing Operations Software Audit",
    headlineLead: "Existing System",
    headlineTail: "Audit.",
    intent: "system-review",
    card: {
      description:
        "A technical review of software you already run — code, data, security, and reliability. Different from an Automation Assessment, which looks at how work gets done rather than at a codebase.",
      timeline: "1 week",
    },
    meta: [
      { label: "Turnaround", value: "1 week" },
    ],
    overview: [
      "You're running software someone else built, an old internal system, or an off-the-shelf tool that has been patched around your business for years. You're not sure whether to fix it, replace it, or stop investing in it.",
      "The Existing System Audit gives you a plain-English assessment of the code, data, security, reliability, and workflow fit — so you know what is broken, what matters, and what to do next.",
      "It is a technical review of existing software. If you instead need to understand a business process before deciding what to automate or build, the Automation Assessment is the better starting point.",
    ],
    included: [
      "Review of current software structure and maintainability",
      "Security and data-risk check",
      "Review of database/data model where access is provided",
      "Workflow-fit assessment: where the software does not match how the team works",
      "Reliability and performance risks",
      "Integration risks",
      "Plain-English report ranked by urgency",
      "30-minute walkthrough call",
    ],
    notIncluded: [
      "Fixing what we find — that's a separate piece of work",
      "Mapping a business process from scratch — that's the Automation Assessment",
      "Formal security penetration testing",
      "Legal or compliance advice",
    ],
    callout: {
      label: "Deliverable",
      title: "A plain-English written report.",
      body: "Delivered within 5 business days of getting access. Every issue is ranked — Critical, High, Medium, Low — and each one explains what it is, why it matters to your business, and what to do about it.",
    },
    idealFor:
      "Owners and teams who inherited, bought, or commissioned software that no longer fits how they work — and want an honest second opinion before spending more money on it.",
    ctaPrompt: "Not sure what you're running?",
    ctaLabel: "Request a System Audit",
    ctaPrimary: "book",
  },
  // ── 03 · Staff Augmentation ────────────────────────────────────────────
  {
    slug: "staff-augmentation",
    num: "09",
    pillar: "staff",
    featured: true,
    title: "Staff Augmentation",
    metaTitle: { absolute: "Staff Augmentation: Full-Stack & AI Engineers | TechTrinity" },
    headlineLead: "Senior engineers,",
    headlineTail: "working inside your team.",
    intent: "staff-augmentation",
    card: {
      description:
        "Add experienced full-stack and AI engineers to your own team. They work in your tools, follow your processes, and report to your leads, for as long as you need the capacity.",
      timeline: "Monthly engagement",
    },
    meta: [
      { label: "Engagement", value: "Monthly, per engineer" },
      { label: "Best for", value: "Teams with more work than people" },
    ],
    overview: [
      "Your roadmap has more work than your team can take on, and hiring takes months. Staff augmentation adds experienced engineers to your team now, without a long recruitment process.",
      "Our engineers join your stand-ups, work in your repositories, tickets, and chat, and take direction from your product and engineering leads. You decide what they work on; we make sure they’re the right people and stay supported.",
      "Engineers work across our core stack — React, Next.js, Node.js, Django, Python, and PostgreSQL — and on AI and automation work, from LLM integrations to agents and workflow automation.",
    ],
    includedLabel: "What You Get",
    included: [
      "Engineers matched to your stack, seniority needs, and working hours",
      "An introductory call with each proposed engineer before they start",
      "Full participation in your tools and rituals — repositories, tickets, chat, stand-ups",
      "Direction from your leads; day-to-day priorities stay with you",
      "A point of contact at TechTrinity for anything about the engagement",
      "Replacement of an engineer if the fit isn’t right",
      "Monthly billing, with team size adjusted as your needs change",
    ],
    notIncluded: [
      "Project management of your roadmap — your leads direct the work",
      "Delivery guarantees for scope we don’t control",
      "Recruitment of permanent employees for your company",
      "Tools, licences, and accounts your team uses, unless agreed",
    ],
    process: {
      label: "How It Works",
      headingLead: "From first call",
      headingTail: "to engineers on your team.",
      steps: [
        {
          num: "01",
          title: "Tell us what you need",
          description:
            "A free call about your stack, the work ahead, the seniority you need, and the hours your team keeps.",
          cost: "Free",
        },
        {
          num: "02",
          title: "Meet the engineers",
          description:
            "We propose engineers who fit, and you talk to each of them before deciding.",
          cost: "Free",
        },
        {
          num: "03",
          title: "Onboard into your team",
          description:
            "They get access to your tools, join your rituals, and start on the work your leads prioritise.",
          cost: "Monthly",
        },
        {
          num: "04",
          title: "Scale as you go",
          description:
            "Add engineers, reduce the team, or end the engagement with the agreed notice as your roadmap changes.",
          cost: "Monthly",
        },
      ],
    },
    callout: {
      label: "Your Team, Your Direction",
      title: "They work for your roadmap.",
      body: "Augmented engineers take direction from your leads and work in your processes. If you’d rather hand over a whole outcome — a product, a system, or an automation — that’s one of our project engagements instead.",
      link: { href: "/services", label: "See project services" },
    },
    idealFor:
      "Product and engineering teams with more on the roadmap than their people can deliver, who need experienced full-stack or AI engineers quickly and want to keep directing the work themselves.",
    faqIds: ["staff-augmentation", "ownership"],
    ctaPrompt: "Need more engineers on your team?",
    ctaLabel: "Discuss Your Team’s Needs",
    ctaPrimary: "book",
    ctaBody:
      "Tell us about your stack, the work ahead, and the kind of engineers you’re looking for.",
  },
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return SERVICE_DETAILS.map((service) => service.slug);
}

export function getServicesByPillar(pillar: ServicePillar): ServiceDetail[] {
  return SERVICE_DETAILS.filter((service) => service.pillar === pillar);
}

/** Title used in visible headings/OG when metaTitle is absolute. */
export function serviceMetaTitle(service: ServiceDetail): string {
  const { metaTitle } = service;
  if (!metaTitle) return service.title;
  return typeof metaTitle === "string" ? metaTitle : metaTitle.absolute;
}

/** The BUYER_FAQ entries answered on a given service page, in listed order. */
export function getServiceFaqs(service: ServiceDetail): FaqItem[] {
  return (service.faqIds ?? [])
    .map((id) => BUYER_FAQ.find((faq) => faq.id === id))
    .filter((faq): faq is FaqItem => !!faq);
}
