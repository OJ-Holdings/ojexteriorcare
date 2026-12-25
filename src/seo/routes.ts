import { SITE_URL } from "@/config/business";

// Every public page with its title, headline and description. The build prerenders this list, writes
// each page's canonical and social tags from it, and builds sitemap.xml from it. A route that
// isn't here isn't prerendered, so Vercel answers it with a real 404.

export type PageMeta = {
  path: string;
  title: string;
  /** The one H1. Privacy and Terms write their own. */
  h1?: string;
  description: string;
  /** Short name for the breadcrumb schema */
  crumb: string;
  /** Service schema, for the service and town pages */
  service?: { name: string; area: string };
  /** Social preview: a real photo in public/og, 1200 by 630. The home page's when not set. */
  og?: { file: string; alt: string };
};

const SE = "Southeast Wisconsin";

export const PAGES: PageMeta[] = [
  {
    path: "/",
    title: "Pressure Washing & Window Cleaning, Kenosha to Milwaukee | OJ",
    h1: "House washing, pressure washing and window cleaning, Kenosha to Milwaukee",
    description: "Two owners from Kenosha. House washing from $300, driveways $50 a car width, windows and decks. Free quotes, usually within the hour: (262) 515-3083.",
    crumb: "Home",
  },
  {
    path: "/services/house-washing",
    title: "House Washing in Kenosha & SE Wisconsin | OJ Exterior Care",
    h1: "House washing in Kenosha and southeast Wisconsin",
    description: "Soft wash house washing from $300 for one story, $400 for two, $500 for three. See green siding come clean on our own jobs. Free quotes.",
    crumb: "House Washing",
    service: { name: "House Washing", area: SE },
    og: { file: "house-washing.jpg", alt: "Green siding before a wash on the left, the same wall clean on the right" },
  },
  {
    path: "/services/driveway-pressure-washing",
    title: "Driveway Pressure Washing, $50 a Car Width | OJ Exterior Care",
    h1: "Driveway pressure washing, priced by the car width",
    description: "Driveway cleaning in Kenosha and southeast Wisconsin. $50 per car width, $150 minimum per visit. Dirt, algae, tire marks and oil spots. Free quotes.",
    crumb: "Driveway Pressure Washing",
    service: { name: "Driveway Pressure Washing", area: SE },
  },
  {
    path: "/services/walkway-cleaning",
    title: "Walkway & Sidewalk Cleaning in SE Wisconsin | OJ Exterior Care",
    h1: "Walkway, sidewalk and front step cleaning",
    description: "Front walks, side yards, sidewalks and steps washed clean in Kenosha and southeast Wisconsin. $75 to $175, $150 minimum per visit. Free quotes.",
    crumb: "Walkway Cleaning",
    service: { name: "Walkway and Sidewalk Cleaning", area: SE },
  },
  {
    path: "/services/patio-cleaning",
    title: "Patio Cleaning in Kenosha & SE Wisconsin | OJ Exterior Care",
    h1: "Patio cleaning for concrete, pavers and stone",
    description: "Algae and dirt off concrete, paver, stone and aggregate patios. Small patios $99 to $150, large $150 to $250, $150 minimum per visit. Free quotes.",
    crumb: "Patio Cleaning",
    service: { name: "Patio Cleaning", area: SE },
  },
  {
    path: "/services/deck-cleaning",
    title: "Deck Cleaning in Kenosha & SE Wisconsin | OJ Exterior Care",
    h1: "Deck cleaning for wood and composite",
    description: "Wood and composite decks, rails and steps, $150 to $400. Gentle pressure that won't chew up the boards. See our own before and afters. Free quotes.",
    crumb: "Deck Cleaning",
    service: { name: "Deck Cleaning", area: SE },
  },
  {
    path: "/services/window-cleaning",
    title: "Window Cleaning in Kenosha & Racine, WI | OJ Exterior Care",
    h1: "Window cleaning in Kenosha, Racine and nearby",
    description: "Home and storefront window cleaning, outside or inside and out. Sills wiped down, screens if you ask. A full home is $150 to $250. Free quotes.",
    crumb: "Window Cleaning",
    service: { name: "Window Cleaning", area: SE },
  },
  {
    path: "/commercial",
    title: "Commercial Window Cleaning in SE Wisconsin | OJ Exterior Care",
    h1: "Commercial window cleaning and pressure washing in southeast Wisconsin",
    description: "Storefront and office glass, entryways and sidewalks, one time or on a schedule. $1M general liability and a written quote by email.",
    crumb: "Commercial",
    service: { name: "Commercial Window Cleaning", area: SE },
  },
  {
    path: "/pressure-washing-kenosha",
    title: "Pressure Washing & House Washing in Kenosha, WI | OJ",
    h1: "Pressure washing and house washing in Kenosha, WI",
    description: "Kenosha is home for us. Siding, walks, patios, decks and windows, with before and afters from Kenosha jobs. Free quotes: (262) 515-3083.",
    crumb: "Kenosha, WI",
    service: { name: "Pressure Washing and House Washing", area: "Kenosha, WI" },
    og: { file: "kenosha.jpg", alt: "A stained front walk in Kenosha on the left, the same walk washed clean on the right" },
  },
  {
    path: "/pressure-washing-racine",
    title: "Pressure Washing & House Washing in Racine, WI | OJ",
    h1: "Pressure washing and house washing in Racine, WI",
    description: "Siding, concrete and glass in Racine, Caledonia, Mount Pleasant and Union Grove, with photos from our Racine County jobs. Free quotes: (262) 515-3083.",
    crumb: "Racine, WI",
    service: { name: "Pressure Washing and House Washing", area: "Racine, WI" },
  },
  {
    path: "/pressure-washing-milwaukee",
    title: "Pressure Washing & House Washing in Milwaukee, WI | OJ",
    h1: "Pressure washing and house washing in Milwaukee",
    description: "Duplexes, bungalows, storefronts and the walks between them, in Milwaukee and Milwaukee County. Two-story homes from $400. Free quotes.",
    crumb: "Milwaukee, WI",
    service: { name: "Pressure Washing and House Washing", area: "Milwaukee, WI" },
  },
  {
    path: "/pressure-washing-waukesha",
    title: "Pressure Washing & House Washing in Waukesha, WI | OJ",
    h1: "Pressure washing and house washing in Waukesha",
    description: "House, driveway, deck and window cleaning in Waukesha, Brookfield, Pewaukee and New Berlin. Clear prices and free quotes: (262) 515-3083.",
    crumb: "Waukesha, WI",
    service: { name: "Pressure Washing and House Washing", area: "Waukesha, WI" },
  },
  {
    path: "/pressure-washing-pleasant-prairie",
    title: "Pressure Washing in Pleasant Prairie, WI | OJ Exterior Care",
    h1: "Pressure washing and window cleaning in Pleasant Prairie",
    description: "Driveways, siding, sheds and windows in Pleasant Prairie, with photos from our jobs there. $150 minimum per visit. Free quotes: (262) 515-3083.",
    crumb: "Pleasant Prairie, WI",
    service: { name: "Pressure Washing and Window Cleaning", area: "Pleasant Prairie, WI" },
  },
  {
    path: "/pressure-washing-antioch-il",
    title: "House & Pressure Washing in Antioch, IL | OJ Exterior Care",
    h1: "House washing and pressure washing in Antioch, IL",
    description: "Siding, townhome entries and patios in Antioch, IL, with before and afters from our Antioch jobs. Free quotes: (262) 515-3083.",
    crumb: "Antioch, IL",
    service: { name: "House Washing and Pressure Washing", area: "Antioch, IL" },
  },
  {
    path: "/pressure-washing-zion-il",
    title: "House & Pressure Washing in Zion, IL | OJ Exterior Care",
    h1: "House washing and pressure washing in Zion, IL",
    description: "House washing, driveways, decks and windows in Zion, Winthrop Harbor and nearby Lake County. Free quotes, usually within the hour.",
    crumb: "Zion, IL",
    service: { name: "House Washing and Pressure Washing", area: "Zion, IL" },
  },
  {
    path: "/our-work",
    title: "Before & After Cleaning Photos | OJ Exterior Care",
    h1: "Before and afters from our own jobs",
    description: "Before and after photos of decks, siding, walks, patios, driveways and windows. All our own jobs in southeast Wisconsin and northern Illinois.",
    crumb: "Our Work",
  },
  {
    path: "/about",
    title: "About Oscar & Jacob of Kenosha | OJ Exterior Care",
    h1: "We're Oscar and Jacob",
    description: "Two friends from Kenosha who own OJ Exterior Care and answer the phone. Insured with $1M general liability, 5.0 on Google. Watch our intro.",
    crumb: "About",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | OJ Exterior Care",
    description: "How OJ Exterior Care collects, uses and protects your information, including text message consent.",
    crumb: "Privacy Policy",
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service | OJ Exterior Care",
    description: "The terms for using ojexteriorcare.com and booking exterior cleaning with OJ Exterior Care.",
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

/** The headline for a page, with a curly apostrophe */
export const headline = (path: string) => findPage(path)!.h1!.replace(/'/g, "’");
