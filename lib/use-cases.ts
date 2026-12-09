export type UseCase = {
  slug: string;
  num: string;
  // Card / index
  cardTitle: string;
  cardBlurb: string;
  // SEO
  metaTitle: string;
  metaDescription: string;
  // Hero
  heroLead: string;
  heroEmphasis: string;
  subhead: string;
  // Problem
  problemHeadline: string;
  problemBullets: string[];
  // What we build
  buildHeadline: string;
  buildItems: string[];
  // Outcome line
  outcome: string;
};

export const USE_CASES: UseCase[] = [
  {
    slug: "lead-and-enquiry-handling",
    num: "01",
    cardTitle: "Lead & Enquiry Handling",
    cardBlurb:
      "Every enquiry read, qualified, and routed in minutes — not whenever someone gets to the inbox.",
    metaTitle: "AI Lead Qualification & Enquiry Automation",
    metaDescription:
      "AI agents that read incoming enquiries, collect missing details, qualify leads, and route them to the right person or CRM stage — with staff handling commitments.",
    heroLead: "Answer every enquiry",
    heroEmphasis: "while it's still warm.",
    subhead:
      "We build AI agents that read incoming enquiries from email, forms, and chat, collect what's missing, qualify them, and route them to the right person — so nobody waits on an inbox.",
    problemHeadline: "When leads wait for someone to have time.",
    problemBullets: [
      "Enquiries sit in shared inboxes until someone reads them.",
      "The same qualifying questions get asked by hand every time.",
      "Details are copied from emails into the CRM manually.",
      "Good leads go cold while poor fits take up sales time.",
    ],
    buildHeadline: "What we build.",
    buildItems: [
      "Enquiry intake across email, forms, and chat",
      "Automatic qualification against your criteria",
      "Follow-up questions for missing details",
      "Routing to the right person or CRM stage",
      "Draft replies for staff to approve",
      "CRM updates without copy and paste",
      "Response-time and routing reports",
    ],
    outcome:
      "Every enquiry acknowledged, qualified, and in the right hands quickly — with your team deciding what gets promised.",
  },
  {
    slug: "document-processing",
    num: "02",
    cardTitle: "Document Processing",
    cardBlurb:
      "Invoices, orders, forms, and contracts read and entered into your systems without retyping.",
    metaTitle: "AI Document Processing & Data Entry Automation",
    metaDescription:
      "Automation that extracts data from invoices, purchase orders, forms, and contracts and enters it into your systems, with low-confidence fields flagged for review.",
    heroLead: "Stop retyping",
    heroEmphasis: "what's already written down.",
    subhead:
      "We build automations that read invoices, orders, forms, and contracts, extract the data you need, check it, and enter it into the right system — flagging anything uncertain for a person.",
    problemHeadline: "When data entry eats the week.",
    problemBullets: [
      "Staff retype details from PDFs and emails into other systems.",
      "Typos and missed fields cause problems further down the line.",
      "Documents arrive in many layouts, so templates keep breaking.",
      "Processing backs up whenever volume spikes or someone is away.",
    ],
    buildHeadline: "What we build.",
    buildItems: [
      "Extraction from PDFs, scans, and emails",
      "Validation against your records",
      "Confidence checks with human review",
      "Entry into your accounting, CRM, or ERP",
      "Exception queues for staff",
      "An audit trail of every document",
      "Throughput and correction-rate reports",
    ],
    outcome:
      "Documents processed in minutes instead of hours — with a person checking only the fields that need checking.",
  },
  {
    slug: "customer-support-automation",
    num: "03",
    cardTitle: "Customer Support",
    cardBlurb:
      "Routine questions answered from your own knowledge and records, with people handling the rest.",
    metaTitle: "AI Customer Support Automation",
    metaDescription:
      "AI support assistants that answer routine customer questions from your own knowledge base and records, draft replies, and escalate sensitive requests to your team.",
    heroLead: "Answer routine questions",
    heroEmphasis: "without the queue.",
    subhead:
      "We build AI support assistants that answer routine questions from your own knowledge base and records, draft replies for the rest, and hand sensitive or uncertain requests to a person.",
    problemHeadline: "When the same questions fill the queue.",
    problemBullets: [
      "Most tickets ask the same handful of questions.",
      "Customers wait for answers that already exist somewhere.",
      "Staff look up order or account status by hand.",
      "Complex issues wait behind simple ones.",
    ],
    buildHeadline: "What we build.",
    buildItems: [
      "Answers grounded in your own knowledge base",
      "Permitted lookups of order or account status",
      "Draft replies for staff to approve",
      "Escalation rules for sensitive requests",
      "Hand-off with full context to a person",
      "Support across email, chat, and messaging",
      "Resolution and escalation reporting",
    ],
    outcome:
      "Routine questions answered quickly and correctly — so your team spends its time on the conversations that need a person.",
  },
  {
    slug: "reporting-automation",
    num: "04",
    cardTitle: "Reporting Automation",
    cardBlurb:
      "The reports and summaries you need, pulled together and delivered automatically — without the weekly spreadsheet chase.",
    metaTitle: "Automated Reporting & AI Summaries",
    metaDescription:
      "Automated reports and dashboards that pull numbers from several systems, reconcile them, and deliver plain-language summaries on a schedule.",
    heroLead: "Reports without the",
    heroEmphasis: "weekly spreadsheet chase.",
    subhead:
      "We automate the reports your team builds by hand — pulling numbers from several systems, reconciling them, and delivering dashboards and plain-language summaries on a schedule.",
    problemHeadline: "When reporting eats half a day.",
    problemBullets: [
      "Someone has to export, clean, and reconcile numbers by hand.",
      "Reports are stale by the time decisions get made.",
      "Each tool tells a slightly different story.",
      "Leaders wait on staff to answer simple questions.",
    ],
    buildHeadline: "What we build.",
    buildItems: [
      "Data pulled from each system automatically",
      "Reconciliation and consistency checks",
      "Dashboards around the questions you ask",
      "Scheduled reports by email or chat",
      "AI-written summaries of what changed",
      "Ask-your-data assistants",
      "Drill-down to source records",
    ],
    outcome:
      "The numbers you need, on time and in one place — reconciled automatically and traceable back to the source.",
  },
];

/** Retired use-case slugs (pre-pivot) and where they now point. */
export const RETIRED_USE_CASE_REDIRECTS: Record<string, string> = {
  "inventory-accuracy": "/use-cases",
  "manual-reporting": "/use-cases/reporting-automation",
  "order-workflows": "/use-cases",
};

export function getUseCase(slug: string): UseCase | undefined {
  return USE_CASES.find((useCase) => useCase.slug === slug);
}

export function getAllUseCaseSlugs(): string[] {
  return USE_CASES.map((useCase) => useCase.slug);
}
