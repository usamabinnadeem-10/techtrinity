import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { SiteFooter } from "./site-footer";

test("renders the existing navigation links", () => {
  render(<SiteFooter />);
  expect(screen.getByRole("link", { name: "Services" })).toBeInTheDocument();
});

test("renders a Cookie settings control", () => {
  render(<SiteFooter />);
  expect(screen.getByRole("button", { name: /cookie settings/i })).toBeInTheDocument();
});

test("links to the three service lines", () => {
  render(<SiteFooter />);
  expect(screen.getByRole("link", { name: "AI & automation" })).toHaveAttribute(
    "href",
    "/services/ai-workflow-automation",
  );
  expect(screen.getByRole("link", { name: "Development" })).toHaveAttribute(
    "href",
    "/services#development",
  );
  expect(
    screen.getByRole("link", { name: "Staff augmentation" }),
  ).toHaveAttribute("href", "/services/staff-augmentation");
});

test("leads with the AI & automation positioning", () => {
  render(<SiteFooter />);
  expect(
    screen.getByText(/AI & automation for growing businesses/i),
  ).toBeInTheDocument();
});
