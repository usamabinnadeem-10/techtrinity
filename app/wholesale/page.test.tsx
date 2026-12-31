import { render, screen } from "@testing-library/react";
import { beforeAll, expect, test, vi } from "vitest";
import WholesalePage, { metadata } from "./page";
import sitemap from "@/app/sitemap";
import { SiteFooter } from "@/components/home/site-footer";

vi.mock("next/navigation", () => ({ usePathname: () => "/wholesale" }));

beforeAll(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
});

test("has its own title and canonical path", () => {
  expect(metadata.title).toBe("Order & Stock Systems for Wholesalers");
  expect(metadata.alternates?.canonical).toBe("/wholesale");
});

test("leads with the wholesale offer and a way to book", () => {
  render(<WholesalePage />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    /take the order once/i,
  );
  const book = screen.getAllByRole("link", { name: /book a free 30-minute call/i });
  expect(book).toHaveLength(2);
  for (const link of book) expect(link).toHaveAttribute("href", "/contact#book");
});

test("promises a fixed price without publishing a figure", () => {
  const { container } = render(<WholesalePage />);
  const main = container.querySelector("main");
  expect(main).toHaveTextContent(/fixed price agreed before we start/i);
  expect(main?.textContent).not.toMatch(/\$\s?\d/);
});

test("can be found from the footer and the sitemap", async () => {
  render(<SiteFooter />);
  expect(screen.getByRole("link", { name: "For wholesalers" })).toHaveAttribute(
    "href",
    "/wholesale",
  );
  const urls = (await sitemap()).map((entry) => new URL(entry.url).pathname);
  expect(urls).toContain("/wholesale");
});
