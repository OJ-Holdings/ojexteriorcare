import { SITE_URL } from "@/config/business";

// Every public page and its own title and description. The build prerenders this list, writes
// each page's canonical and social tags from it, and builds sitemap.xml from it. A route that
// isn't here isn't prerendered, so Vercel answers it with a real 404.

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** Short name for the breadcrumb schema */
  crumb: string;
  /** Service schema, for the service and city pages */
  service?: { name: string; area: string };
};

export const PAGES: PageMeta[] = [
  {
    path: "/",
    title: "House & Pressure Washing in SE Wisconsin | OJ Exterior Care",
    description:
      "House washing, pressure washing and window cleaning across Milwaukee, Waukesha, Racine, Kenosha, Walworth and Lake County IL. Free quotes: (262) 515-3083.",
    crumb: "Home",
  },
  {
    path: "/our-work",
    title: "Before & After Cleaning Photos | OJ Exterior Care",
    description:
      "Before and after photos of real driveway, patio, deck and window jobs by OJ Exterior Care in Kenosha and southeast Wisconsin. See the work, then get a free quote.",
    crumb: "Our Work",
  },
  {
    path: "/about",
    title: "About Oscar & Jacob of Kenosha | OJ Exterior Care",
    description:
      "OJ Exterior Care is Oscar and Jacob, two guys from Kenosha. Fully insured, 5.0 on Google, and an owner signs off on every job. Meet the crew.",
    crumb: "About",
  },
  {
    path: "/commercial",
    title: "Commercial Window Cleaning in SE Wisconsin | OJ Exterior Care",
    description:
      "Storefront and office window cleaning, entryway washing and sidewalk cleaning, one-time or recurring. $1M liability insurance, COI on request. Free quotes.",
    crumb: "Commercial",
    service: { name: "Commercial Window Cleaning", area: "Southeast Wisconsin" },
  },
  {
    path: "/pressure-washing-kenosha",
    title: "House Washing & Pressure Washing in Kenosha, WI | OJ Exterior Care",
    description:
      "House washing, pressure washing and window cleaning in Kenosha, WI. Driveways, patios, sidewalks and more. Free quotes: (262) 515-3083.",
    crumb: "Kenosha, WI",
    service: { name: "Pressure Washing and House Washing", area: "Kenosha, WI" },
  },
  {
    path: "/pressure-washing-racine",
    title: "House Washing & Pressure Washing in Racine, WI | OJ Exterior Care",
    description:
      "House washing, pressure washing and window cleaning in Racine, WI and across Racine County. Free quotes: (262) 515-3083.",
    crumb: "Racine, WI",
    service: { name: "Pressure Washing and House Washing", area: "Racine, WI" },
  },
  {
    path: "/pressure-washing-milwaukee",
    title: "Pressure Washing & House Washing Serving Milwaukee | OJ",
    description:
      "House washing, window cleaning and pressure washing serving Milwaukee and Milwaukee County. Duplexes from $400. 5.0 on Google. Free quotes: (262) 515-3083.",
    crumb: "Milwaukee, WI",
    service: { name: "Pressure Washing and House Washing", area: "Milwaukee, WI" },
  },
  {
    path: "/pressure-washing-waukesha",
    title: "Pressure Washing & House Washing Serving Waukesha | OJ",
    description:
      "House washing, driveway, deck and window cleaning serving Waukesha, Brookfield, Pewaukee and New Berlin. Clear prices, free quotes: (262) 515-3083.",
    crumb: "Waukesha, WI",
    service: { name: "Pressure Washing and House Washing", area: "Waukesha, WI" },
  },
  {
    path: "/pressure-washing-zion-il",
    title: "House Washing & Pressure Washing in Zion, IL | OJ Exterior Care",
    description:
      "House washing, pressure washing and window cleaning in Zion, IL and across Lake County. Free quotes: (262) 515-3083.",
    crumb: "Zion, IL",
    service: { name: "Pressure Washing and House Washing", area: "Zion, IL" },
  },
  {
    path: "/services/house-washing",
    title: "House Washing in SE Wisconsin, From $300 | OJ Exterior Care",
    description:
      "Soft wash house washing for vinyl and painted siding, trim and soffits. From $300 for one story. See real before and afters. Free quotes: (262) 515-3083.",
    crumb: "House Washing",
    service: { name: "House Washing", area: "Southeast Wisconsin" },
  },
  {
    path: "/services/deck-cleaning",
    title: "Deck Cleaning in SE Wisconsin | OJ Exterior Care",
    description:
      "Deck cleaning for wood and composite in Kenosha and southeast Wisconsin. Boards, rails and steps, $150 to $400. Gentle on the grain. Free quotes.",
    crumb: "Deck Cleaning",
    service: { name: "Deck Cleaning", area: "Southeast Wisconsin" },
  },
  {
    path: "/services/driveway-pressure-washing",
    title: "Driveway Pressure Washing in SE Wisconsin | OJ Exterior Care",
    description:
      "Driveway cleaning in Kenosha and southeast Wisconsin. $50 per car width, $150 minimum. Dirt, algae, tire marks and oil spots treated. Free quotes: (262) 515-3083.",
    crumb: "Driveway Pressure Washing",
    service: { name: "Driveway Pressure Washing", area: "Southeast Wisconsin" },
  },
  {
    path: "/services/window-cleaning",
    title: "Window Cleaning in Kenosha & SE Wisconsin | OJ Exterior Care",
    description:
      "Streak-free window cleaning, inside and out, for homes in Kenosha and southeast Wisconsin. Starting from $75. Sills wiped down, screens on request. Free quotes.",
    crumb: "Window Cleaning",
    service: { name: "Window Cleaning", area: "Southeast Wisconsin" },
  },
  {
    path: "/services/patio-cleaning",
    title: "Patio Cleaning in Kenosha & SE Wisconsin | OJ Exterior Care",
    description:
      "Patio cleaning for concrete, pavers and stone in Kenosha and southeast Wisconsin. Starting from $99. We lift algae, dirt and stains without harming the surface.",
    crumb: "Patio Cleaning",
    service: { name: "Patio Cleaning", area: "Southeast Wisconsin" },
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | OJ Exterior Care",
    description:
      "How OJ Exterior Care collects, uses and protects your information, including text message consent.",
    crumb: "Privacy Policy",
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service | OJ Exterior Care",
    description:
      "The terms for using ojexteriorcare.com and booking exterior cleaning with OJ Exterior Care.",
    crumb: "Terms of Service",
  },
];

export const NOT_FOUND_META = {
  title: "Page Not Found | OJ Exterior Care",
  description: "That page doesn't exist. Head back to the OJ Exterior Care home page.",
};

export const ADMIN_META = { title: "Admin | OJ Exterior Care", description: "Staff sign-in." };

export const pageUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

export const findPage = (pathname: string): PageMeta | undefined => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PAGES.find((p) => p.path === clean);
};
