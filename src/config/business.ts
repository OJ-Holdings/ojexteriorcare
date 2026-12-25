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
 * Business listings for the schema's sameAs. Google, Nextdoor and BBB were opened on Dec 22, 2026
 * and show our name, phone and website. Yelp blocks automated checks, so its link comes from a
 * search result, which still showed an old phone number.
 */
export const LISTINGS = [
  { label: "Google", href: "https://www.google.com/maps?cid=12482320190004739793" },
  { label: "Yelp", href: "https://www.yelp.com/biz/oj-exterior-care-kenosha" },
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
  { label: "Milwaukee, WI", town: "Milwaukee", href: "/pressure-washing-milwaukee" },
  { label: "Waukesha, WI", town: "Waukesha", href: "/pressure-washing-waukesha" },
  { label: "Pleasant Prairie, WI", town: "Pleasant Prairie", href: "/pressure-washing-pleasant-prairie" },
  { label: "Antioch, IL", town: "Antioch", href: "/pressure-washing-antioch-il" },
  { label: "Zion, IL", town: "Zion", href: "/pressure-washing-zion-il" },
];

export const SERVICE_PAGES = [
  { label: "House Washing", href: "/services/house-washing" },
  { label: "Driveway Pressure Washing", href: "/services/driveway-pressure-washing" },
  { label: "Walkway & Sidewalk Cleaning", href: "/services/walkway-cleaning" },
  { label: "Patio Cleaning", href: "/services/patio-cleaning" },
  { label: "Deck Cleaning", href: "/services/deck-cleaning" },
  { label: "Window Cleaning", href: "/services/window-cleaning" },
];

export const TEL = "tel:+12625153083";
export const SMS = "sms:+12625153083";

/** Every town we list, by county. Northern Illinois is Lake County, plus Glencoe in Cook County. */
export const AREAS = [
  { name: "Kenosha County", towns: ["Kenosha", "Pleasant Prairie", "Somers", "Bristol", "Paddock Lake", "Salem Lakes", "Twin Lakes"] },
  { name: "Racine County", towns: ["Racine", "Mount Pleasant", "Caledonia", "Sturtevant", "Union Grove", "Burlington"] },
  { name: "Milwaukee County", towns: ["Milwaukee", "Whitefish Bay", "Shorewood", "Fox Point", "Wauwatosa", "Greenfield", "Franklin", "Oak Creek"] },
  { name: "Waukesha County", towns: ["Waukesha", "Brookfield", "Elm Grove", "New Berlin", "Muskego", "Pewaukee", "Menomonee Falls"] },
  { name: "Walworth County", towns: ["Lake Geneva", "Delavan", "Elkhorn", "Williams Bay", "Fontana", "East Troy"] },
  { name: "Northern Illinois", towns: ["Waukegan", "Gurnee", "Zion", "Winthrop Harbor", "Antioch", "Libertyville", "Lake Forest", "Lake Bluff", "Highland Park", "Glencoe"] },
];

/** Our intro on YouTube. The player only loads when someone taps it. */
export const INTRO_VIDEO = { id: "lgllHbpAyIQ", href: "https://youtu.be/lgllHbpAyIQ" };
