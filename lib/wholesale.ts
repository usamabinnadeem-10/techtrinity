import { BUYER_FAQ, type FaqItem } from "@/lib/offer";

/**
 * Copy for /wholesale, the page a wholesaler lands on after our first message.
 * The offer is one small job at a fixed price agreed before work starts, so
 * nothing here should read like a full-system project.
 */

export const WHOLESALE_CTA_LABEL = "Book a Free 30-Minute Call";

export const WHOLESALE_PROBLEMS = [
  "Orders arrive by email, phone, and message, then someone types them in again.",
  "The stock sheet says twelve. The shelf says four, and the customer has already been promised ten.",
  "Picking runs on printed emails, so short and wrong orders are found by the customer.",
  "Invoices are typed a second time into the accounts software, days after the goods left.",
  "One person knows how it all fits together, and they can’t take a week off.",
];

export const WHOLESALE_JOBS = [
  {
    title: "Order to invoice",
    body: "Enter a trade order once. It becomes the picking list, then the invoice, and stock changes as it goes.",
  },
  {
    title: "Stock you can trust",
    body: "One count the office and the warehouse both see, with what is on the shelf, what is promised, and why it changed.",
  },
  {
    title: "Trade customers ordering for themselves",
    body: "A private page where your trade customers see their own prices and place their own orders.",
  },
  {
    title: "Knowing what to reorder",
    body: "A list of what is running low, based on what you sell and how long your suppliers take.",
  },
];

export const WHOLESALE_STEPS = [
  {
    title: "A free call",
    body: "Take us through your last trade order, from arriving to being paid. We look for the one job that costs you most.",
  },
  {
    title: "A fixed price in writing",
    body: "One page with what you get, what it costs, and when it is ready. If you want more later, you approve the cost first.",
  },
  {
    title: "Built on your real orders",
    body: "Your team tries it with your own products and orders while we build, not at the end.",
  },
  {
    title: "Live, with support",
    body: "Two weeks of launch support are included. If it earns its place, we talk about the next job.",
  },
];

export const WHOLESALE_FAQ: FaqItem[] = [
  {
    id: "accounts-software",
    question: "Do we have to replace our accounts software?",
    answer:
      "No. Most first jobs sit beside the accounts software you already use. Before we agree a price, we check whether the two can be connected, and tell you if they can’t.",
  },
  {
    id: "existing-package",
    question: "We already pay for a stock package. Is this still for us?",
    answer:
      "It may not be. If the package can do the job with a better setup, we’ll say so. If your team keeps a spreadsheet beside it, that spreadsheet is usually the job worth fixing.",
  },
  {
    id: "who-uses-it",
    question: "Who already uses what you’ve built?",
    answer:
      "The clearest example is TappyIO, which our founder built for his own family’s wholesale textile business. It was made for that business, so yours would be shaped around how you work rather than copied from it.",
    link: { href: "/work/tappyio", label: "Read the TappyIO case study" },
  },
  ...BUYER_FAQ.filter((faq) => faq.id === "ownership"),
];
