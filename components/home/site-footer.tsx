import Link from "next/link";
import { CookieSettingsLink } from "@/components/analytics/cookie-settings-link";

import { ORG_ADDRESS_LINE } from "@/lib/site";

type FooterLink = {
  href: string;
  label: string;
  external?: boolean;
};

const FOOTER_LINKS: FooterLink[] = [
  { href: "/#work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/use-cases", label: "Use Cases" },
  { href: "/wholesale", label: "For wholesalers" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  {
    href: "https://www.linkedin.com/company/108867952",
    label: "LinkedIn",
    external: true,
  },
];

/** The three service lines, in the order the business leads with them. */
const SERVICE_LINE_LINKS: FooterLink[] = [
  { href: "/services/ai-workflow-automation", label: "AI & automation" },
  { href: "/services#development", label: "Development" },
  { href: "/services/staff-augmentation", label: "Staff augmentation" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-display text-[19px] font-bold tracking-[-0.03em]">
              TechTrinity
            </span>
            <span className="max-w-[320px] text-[12px] font-light leading-[1.6] text-muted-foreground">
              AI &amp; automation for growing businesses — plus custom
              software development and staff augmentation.
            </span>
            <address className="max-w-[320px] text-[12px] font-light not-italic leading-[1.6] text-muted-foreground">
              {ORG_ADDRESS_LINE}
            </address>
          </div>
          <ul className="flex flex-wrap gap-7">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsLink className="text-[13px] text-muted-foreground transition-colors hover:text-foreground" />
            </li>
          </ul>
          <span className="font-mono text-[13px] text-muted-foreground">
            © 2026 TechTrinity
          </span>
        </div>
        <nav
          aria-label="Services"
          className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-border pt-5"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Services
          </span>
          {SERVICE_LINE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
