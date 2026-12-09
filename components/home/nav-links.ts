export type NavLink = {
  href: string;
  label: string;
  /** One-line description of the destination, shown as a row caption on mobile. */
  caption: string;
};

export const NAV_LINKS: NavLink[] = [
  { href: "/#work", label: "Work", caption: "Case studies & shipped systems" },
  { href: "/services", label: "Services", caption: "AI & automation, development, staff augmentation" },
  { href: "/use-cases", label: "Use Cases", caption: "What we automate" },
  { href: "/about", label: "About", caption: "The team behind it" },
  { href: "/blog", label: "Blog", caption: "Notes from the build" },
];
