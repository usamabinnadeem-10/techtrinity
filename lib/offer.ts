/**
 * Canonical commercial and identity copy shared across the homepage, services,
 * about, and contact surfaces (brief TT-02, TT-03, TT-13). Every surface that
 * describes the buying process, response time, support terms, or the founder's
 * identity must read from here so they tell the same story.
 */

// ── Founder identity (TT-02) ────────────────────────────────────────────────

export const FOUNDER_DISPLAY_NAME = "Usama Nadeem";
export const FOUNDER_TITLE = "Founder & CEO";
export const FOUNDER_LOCATION = "Lahore, Pakistan";
export const FOUNDER_CANONICAL_BADGE = "Engineering experience at Canonical";

export const FOUNDER_BIO =
  "I’m Usama Nadeem, Founder & CEO of TechTrinity. I built TappyIO for my family’s wholesale business and still work on it, which taught me what software has to survive in daily use: messy data, real exceptions, and teams who depend on it. That shapes how we approach AI and automation: understand the work first, automate the parts that should be automated, and keep people in control of the rest.";

/** Card label for work the founder did as an employee (Canonical, Xenia, Hirecinch). */
export const EMPLOYMENT_WORK_LABEL = "Founder’s engineering work";
export const OWN_PRODUCT_LABEL = "Founder’s own product";

// ── Promises (TT-03) ────────────────────────────────────────────────────────

export const RESPONSE_PROMISE = "We aim to reply within one business day.";
export const CONTACT_SUCCESS_MESSAGE =
  "Thanks—your message has been received. We aim to reply within one business day.";

export const SCOPE_PROMISE =
  "Clear scope, agreed milestones, and changes approved before additional work begins.";

export const DESIGN_PROMISE =
  "Design and approve the key user journeys before building each phase.";

/** Current approved launch-support term. Do not change without owner approval. */
export const LAUNCH_SUPPORT_TERM = "two weeks";
export const LAUNCH_SUPPORT_COPY =
  "Two weeks of launch support are included. Ongoing maintenance and improvements are available separately under an agreement — no 24/7 cover, guaranteed uptime, or unlimited fixes.";

// ── Buying process (homepage process section) ──────────────────────────────

export type EngagementStep = {
  num: string;
  title: string;
  description: string;
  /** Whether the step is free, paid, or depends on the situation. */
  cost: "Free" | "Paid, if needed" | "Scoped & priced" | "Included";
};

export const ENGAGEMENT_STEPS: EngagementStep[] = [
  {
    num: "01",
    title: "Introductory call",
    cost: "Free",
    description:
      "A free 30-minute conversation about the work you want to automate or build, what it costs you today, and practical next steps — including whether an off-the-shelf tool would serve you better.",
  },
  {
    num: "02",
    title: "Scope review or automation assessment",
    cost: "Paid, if needed",
    description:
      "If you already know what you need, we review it and move to a proposal. If it’s not yet clear where AI or automation will pay off, we recommend a paid, separately scoped automation assessment first.",
  },
  {
    num: "03",
    title: "Scoped implementation",
    cost: "Scoped & priced",
    description:
      "A written proposal with clear scope, agreed milestones, and changes approved before additional work begins. Automations are tested on your real examples before they go live.",
  },
  {
    num: "04",
    title: "Launch & support",
    cost: "Included",
    description:
      "Deployment and handover of agreed code, workflows, documentation, and access. Two weeks of launch support are included; ongoing monitoring and improvements are available separately.",
  },
];

// ── CTA destinations & service intents ───────────────────────

/**
 * Allowlisted `?service=` values for /contact. Keys are the URL slugs; values
 * are the form's service labels. Anything not in this map is ignored.
 */
export const SERVICE_INTENTS = {
  "ai-automation": "AI & automation",
  "workflow-assessment": "AI & automation",
  development: "Custom software development",
  // Legacy slug from earlier campaigns and links; maps to development.
  operations: "Custom software development",
  mvp: "MVP/product development",
  website: "Website",
  "staff-augmentation": "Staff augmentation",
  "system-review": "Existing system review",
  support: "Ongoing support",
  "not-sure": "Not sure yet",
} as const;

export type ServiceIntent = keyof typeof SERVICE_INTENTS;

export const BOOK_HREF = "/contact#book";
export const MESSAGE_HREF = "/contact#message";

export function messageHref(service?: ServiceIntent): string {
  return service ? `/contact?service=${service}#message` : MESSAGE_HREF;
}

export const PRIMARY_CTA_LABEL = "Book a Free Automation Call";
export const PRIMARY_CTA_HELPER =
  "A free 30-minute conversation about where AI and automation could save your team time, and what to do first.";

// ── Buying-objection FAQ ────────────────────────────────────────────

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  /** Optional link for a follow-up destination. */
  link?: { href: string; label: string };
};

export const BUYER_FAQ: FaqItem[] = [
  {
    id: "where-to-start",
    question: "Where should we start with AI?",
    answer:
      "With one repetitive task that has a clear owner and plenty of real examples — enquiries, documents, data entry, routine requests, or reporting. We automate that first, measure it, and expand only once it is proving its value.",
    link: { href: "/services/workflow-assessment", label: "About the automation assessment" },
  },
  {
    id: "need-ai",
    question: "Do we actually need AI?",
    answer:
      "Not always. Many tasks are better handled by a standard integration or a simple rule-based automation, which is cheaper to run and easier to trust. We use AI where it improves the work enough to justify its added complexity and running cost, and tell you when it doesn’t.",
    link: { href: "/services/ai-workflow-automation", label: "AI & automation" },
  },
  {
    id: "existing-software",
    question: "Can it work with the tools we already use?",
    answer:
      "Often, yes. Before committing, we check which integrations, APIs, exports, and access your current tools actually offer. Where a system can’t be connected reliably, we tell you and suggest a workable alternative.",
  },
  {
    id: "control",
    question: "How do we stay in control of what the AI does?",
    answer:
      "We agree up front what an automation may do on its own and what needs a person’s approval. It gets only the access it needs, its actions are logged, and when information is missing or uncertain it hands over to a person instead of guessing.",
  },
  {
    id: "ownership",
    question: "Do we own the work?",
    answer:
      "The bespoke code, workflows, documentation, and account access agreed in your contract are handed over so your business retains control. Third-party services — model providers, hosting, SaaS subscriptions, paid APIs — stay under their own providers’ terms.",
  },
  {
    id: "after-launch",
    question: "What happens after launch?",
    answer:
      "Two weeks of launch support are included. After that, ongoing monitoring, maintenance, and improvements are available under a separate agreement. We don’t offer 24/7 cover or guaranteed uptime.",
    link: { href: "/services/growth-retainer", label: "Ongoing support & improvements" },
  },
  {
    id: "development",
    question: "Do you still build custom software?",
    answer:
      "Yes. Development is our second service line: custom software, MVPs, business websites, and audits of existing systems, built with React, Next.js, Node.js, Django, and PostgreSQL.",
    link: { href: "/services#development", label: "Development services" },
  },
  {
    id: "staff-augmentation",
    question: "Can we add your engineers to our own team?",
    answer:
      "Yes. Through staff augmentation, our engineers join your team, work in your tools and processes, and report to your leads, for as long as you need the extra capacity.",
    link: { href: "/services/staff-augmentation", label: "Staff augmentation" },
  },
];
