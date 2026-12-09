import { describe, expect, test } from "vitest";
import { BUYER_FAQ, SERVICE_INTENTS } from "@/lib/offer";
import {
  getAllServiceSlugs,
  getServiceFaqs,
  getServicesByPillar,
  PILLARS,
  SERVICE_DETAILS,
  serviceMetaTitle,
} from "@/lib/services";

describe("service catalogue", () => {
  test("keeps every existing slug and adds the new routes", () => {
    expect(getAllServiceSlugs()).toEqual(
      expect.arrayContaining([
        "product-sprint",
        "build-only",
        "growth-retainer",
        "technical-audit",
        "workflow-assessment",
        "ai-workflow-automation",
        "mvp-development",
        "business-websites",
        "staff-augmentation",
      ]),
    );
  });

  test("leads with AI & automation, then development, then staff augmentation", () => {
    expect(PILLARS.map((p) => p.id)).toEqual(["ai", "development", "staff"]);
    expect(SERVICE_DETAILS[0].slug).toBe("ai-workflow-automation");
    expect(getServicesByPillar("ai").map((s) => s.slug)).toEqual([
      "ai-workflow-automation",
      "workflow-assessment",
      "growth-retainer",
    ]);
    expect(getServicesByPillar("development").map((s) => s.slug)).toEqual([
      "product-sprint",
      "build-only",
      "mvp-development",
      "business-websites",
      "technical-audit",
    ]);
    expect(getServicesByPillar("staff").map((s) => s.slug)).toEqual([
      "staff-augmentation",
    ]);
  });

  test("every pillar links to one of its own services", () => {
    for (const pillar of PILLARS) {
      const slugs = getServicesByPillar(pillar.id).map((s) => `/services/${s.slug}`);
      expect(slugs).toContain(pillar.href);
    }
  });

  test("slugs and page titles are unique", () => {
    const slugs = getAllServiceSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
    const titles = SERVICE_DETAILS.map(serviceMetaTitle);
    expect(new Set(titles).size).toBe(titles.length);
  });

  test("absolute titles are not double-suffixed", () => {
    for (const service of SERVICE_DETAILS) {
      const title = serviceMetaTitle(service);
      expect(title).not.toMatch(/TechTrinity.*TechTrinity/);
      if (typeof service.metaTitle === "string") {
        expect(service.metaTitle).not.toMatch(/TechTrinity/);
      }
    }
  });

  test("every intent is on the contact allowlist", () => {
    for (const service of SERVICE_DETAILS) {
      expect(Object.keys(SERVICE_INTENTS)).toContain(service.intent);
    }
  });

  test("FAQ ids resolve to buyer FAQ entries", () => {
    const ids = BUYER_FAQ.map((f) => f.id);
    for (const service of SERVICE_DETAILS) {
      for (const id of service.faqIds ?? []) expect(ids).toContain(id);
      expect(getServiceFaqs(service)).toHaveLength(service.faqIds?.length ?? 0);
    }
  });
});

describe("pricing", () => {
  test("publishes no prices on any service (prices removed in #19)", () => {
    for (const service of SERVICE_DETAILS) {
      const copy = JSON.stringify(service);
      expect(copy).not.toMatch(/\$\d/);
      expect(service.meta.map((m) => m.label)).not.toContain("Starting at");
    }
  });

  test("no absolute scope or support guarantees remain", () => {
    const copy = JSON.stringify(SERVICE_DETAILS);
    expect(copy).not.toMatch(/no hourly surprises/i);
    expect(copy).not.toMatch(/no discovery phase to pay for/i);
    expect(copy).not.toMatch(/without paying for a full discovery/i);
    expect(copy).not.toMatch(/fixed price/i);
    expect(copy).not.toMatch(/every screen/i);
  });
});
