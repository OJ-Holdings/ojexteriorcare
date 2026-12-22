// One source for the business facts used in the footer, the page tags and the schema.

/** The live host. The bare domain redirects here, so every absolute URL uses www. */
export const SITE_URL = "https://www.ojexteriorcare.com";

export const BUSINESS_NAME = "OJ Exterior Care";
export const PHONE_DISPLAY = "(262) 515-3083";
export const PHONE_E164 = "+1-262-515-3083";
export const EMAIL = "ojexteriorcare@gmail.com";

/** Shown in the footer, and listed in the schema. */
export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/ojexteriorcare/" },
  { label: "Facebook", href: "https://www.facebook.com/ojexteriorcarewi" },
  { label: "TikTok", href: "https://www.tiktok.com/@oj.exterior.care" },
  { label: "YouTube", href: "https://www.youtube.com/@ojexteriorcare" },
];

/**
 * Business listings for the schema's sameAs. Each one was opened on Dec 22, 2026 and shows our
 * name, phone and website. Yelp is left out: it blocked the check, so it isn't confirmed.
 */
export const LISTINGS = [
  { label: "Google", href: "https://www.google.com/maps?cid=12482320190004739793" },
  { label: "Nextdoor", href: "https://nextdoor.com/pages/oj-exterior-care-kenosha-wi/" },
  {
    label: "BBB",
    href: "https://www.bbb.org/us/wi/kenosha/profile/pressure-washing/oj-exterior-care-0694-1000077139",
  },
];

/** City and service pages, linked from the footer and the service area section. */
export const CITY_PAGES = [
  { label: "Kenosha, WI", town: "Kenosha", href: "/pressure-washing-kenosha" },
  { label: "Racine, WI", town: "Racine", href: "/pressure-washing-racine" },
  { label: "Zion, IL", town: "Zion", href: "/pressure-washing-zion-il" },
];

export const SERVICE_PAGES = [
  { label: "Driveway Pressure Washing", href: "/services/driveway-pressure-washing" },
  { label: "Patio Cleaning", href: "/services/patio-cleaning" },
  { label: "Window Cleaning", href: "/services/window-cleaning" },
];
