import { BUSINESS_NAME, EMAIL, LISTINGS, PHONE_E164, SITE_URL, SOCIALS } from "@/config/business";
import { CITIES } from "@/content/cities";
import { COMMERCIAL_FAQS, HOME_FAQS, SERVICES, type Faq } from "@/content/services";
import { pageUrl, type PageMeta } from "@/seo/routes";

const BUSINESS_ID = `${SITE_URL}/#business`;

const business = {
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: BUSINESS_NAME,
  description:
    "House washing, pressure washing and window cleaning across southeast Wisconsin and northern Illinois.",
  telephone: PHONE_E164,
  email: EMAIL,
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 500, height: 500 },
  image: `${SITE_URL}/og-image.jpg`,
  // Service-area business: the city only, no street address
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kenosha",
    addressRegion: "WI",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Kenosha County, WI" },
    { "@type": "AdministrativeArea", name: "Racine County, WI" },
    { "@type": "AdministrativeArea", name: "Milwaukee County, WI" },
    { "@type": "AdministrativeArea", name: "Waukesha County, WI" },
    { "@type": "AdministrativeArea", name: "Walworth County, WI" },
    { "@type": "AdministrativeArea", name: "Lake County, IL" },
    { "@type": "City", name: "Glencoe, IL" },
  ],
  knowsAbout: [
    "House Washing",
    "Soft Washing",
    "Pressure Washing",
    "Window Cleaning",
    "Driveway Cleaning",
    "Deck Cleaning",
    "Commercial Window Cleaning",
  ],
  contactPoint: { "@type": "ContactPoint", telephone: PHONE_E164, contactType: "customer service" },
  sameAs: [...SOCIALS, ...LISTINGS].map((s) => s.href),
};

/** The questions shown on each page. Schema may only list what people can read there. */
const pageFaqs = (path: string): Faq[] => {
  if (path === "/") return HOME_FAQS;
  if (path === "/commercial") return COMMERCIAL_FAQS;
  return [...SERVICES, ...CITIES].find((p) => p.path === path)?.faqs ?? [];
};

/** The structured data for one page, as one graph. */
export function pageSchema(page: PageMeta) {
  const graph: object[] = [business];
  if (page.path === "/") {
    graph.push({
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: BUSINESS_NAME,
      publisher: { "@id": BUSINESS_ID },
    });
  } else {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.crumb, item: pageUrl(page.path) },
      ],
    });
  }
  if (page.service) {
    graph.push({
      "@type": "Service",
      name: page.service.name,
      serviceType: page.service.name,
      areaServed: page.service.area,
      description: page.description,
      url: pageUrl(page.path),
      provider: { "@id": BUSINESS_ID },
    });
  }
  const faqs = pageFaqs(page.path);
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
