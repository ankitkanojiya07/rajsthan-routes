import { destinations } from "./destinations";
import { packages } from "./packages";
import { experiences } from "./experiences";
import { guides } from "./guides";

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

/** Six tabs, per the sitemap. Dropdowns carry the depth; everything stays two clicks from home. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Destinations",
    href: "/destinations/",
    children: [
      ...destinations.map((d) => ({ label: d.name, href: `/destinations/${d.slug}/` })),
      { label: "All Destinations", href: "/destinations/" },
    ],
  },
  {
    label: "Tour Packages",
    href: "/tour-packages/",
    children: [
      ...packages.map((p) => ({ label: p.name, href: `/tour-packages/${p.slug}/` })),
      { label: "All Packages", href: "/tour-packages/" },
    ],
  },
  {
    label: "Experiences",
    href: "/experiences/",
    children: experiences.map((e) => ({ label: e.navLabel, href: `/experiences/${e.slug}/` })),
  },
  {
    label: "Plan Your Trip",
    href: "/plan-your-trip/",
    children: guides.map((g) => ({ label: g.name, href: `/plan-your-trip/${g.slug}/` })),
  },
  { label: "Blog", href: "/blog/" },
];

export const secondaryNav = [
  { label: "About", href: "/about-us/" },
  { label: "Contact", href: "/contact-us/" },
];
