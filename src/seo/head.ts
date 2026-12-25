import { SITE_URL } from "@/config/business";
import { pageUrl, type PageMeta } from "@/seo/routes";
import { pageSchema } from "@/seo/schema";

/** The home page's preview, and the one for any page without its own */
const HOME_OG = { file: "home.jpg", alt: "A gray, dirty deck on the left, the same deck washed clean on the right" };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Title, description, canonical, social tags and schema for one public page. */
export function pageHead(page: PageMeta): string {
  const title = esc(page.title);
  const description = esc(page.description);
  const url = pageUrl(page.path);
  const og = page.og ?? HOME_OG;
  const image = `${SITE_URL}/og/${og.file}`;
  // "<" is escaped so the JSON can never close the script tag
  const schema = JSON.stringify(pageSchema(page)).replace(/</g, "\\u003c");
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="OJ Exterior Care" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(og.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${schema}</script>`,
  ].join("\n    ");
}

/** Pages that must stay out of search: the 404 page and /admin. */
export function hiddenHead(meta: { title: string; description: string }): string {
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="noindex, nofollow" />`,
  ].join("\n    ");
}

export function sitemapXml(pages: PageMeta[]): string {
  const urls = pages.map((p) => `  <url>\n    <loc>${pageUrl(p.path)}</loc>\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
