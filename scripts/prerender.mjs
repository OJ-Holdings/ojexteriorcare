// Last step of `npm run build`: turns the client build into one HTML file per page, with that
// page's text, title, canonical, social tags and schema already in it. Fails the build rather
// than ship a page that came out empty.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssr = path.join(root, "dist-ssr");

const { buildPages, notBuilt, sitemap } = await import(pathToFileURL(path.join(ssr, "entry-server.js")).href);

// Version 3 goes up for review a few pages at a time. A page that still has the holding note can never go live.
if (process.env.VERCEL_ENV === "production" && notBuilt.length) {
  throw new Error(`These pages aren't built yet, so this can't go live: ${notBuilt.join(", ")}`);
}

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const HEAD = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error("index.html is missing its <!--seo--> block or empty #root");
}

// Everything a page needs is named up front, so the browser fetches it at once instead of in a chain
const manifest = JSON.parse(fs.readFileSync(path.join(dist, ".vite", "manifest.json"), "utf8"));
const chunks = (key, seen = new Set()) => {
  if (seen.has(key)) return seen;
  if (!manifest[key]) throw new Error(`No built file for ${key}`);
  seen.add(key);
  for (const dep of manifest[key].imports ?? []) chunks(dep, seen);
  return seen;
};
const entry = chunks("index.html");
const fonts = fs.readdirSync(path.join(dist, "assets")).filter((f) => /^(archivo|instrument-sans)-.*\.woff2$/.test(f));
if (fonts.length !== 2) throw new Error(`Expected 2 fonts to preload, found ${fonts.length}`);
/** The first photo, so a phone starts on it before it has read the styles */
const firstPhoto = (html) => {
  const m = /<source type="image\/avif" srcSet="([^"]+)" sizes="([^"]+)"\/><img[^>]*fetchpriority="high"/i.exec(html);
  return m ? [`<link rel="preload" as="image" type="image/avif" imagesrcset="${m[1]}" imagesizes="${m[2]}" fetchpriority="high" />`] : [];
};
const preloads = (page) =>
  [
    ...firstPhoto(page.html),
    ...fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`),
    ...[...chunks(page.module)].filter((k) => !entry.has(k)).map((k) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${manifest[k].file}" />`),
  ].join("\n    ");

const pages = buildPages();
for (const page of pages) {
  const isPublic = page.head.includes('rel="canonical"');
  const h1s = page.html.match(/<h1[\s>]/g)?.length ?? 0;
  if (isPublic && (h1s !== 1 || page.html.length < 5000)) {
    throw new Error(`${page.file}: expected one h1 and real content, got ${h1s} h1 and ${page.html.length} characters`);
  }
  // Function replacements, so a "$" in the copy is never read as a replacement pattern
  const html = template
    .replace('<script type="module" crossorigin', '<script type="module" fetchpriority="low" crossorigin') // the words and photos are already in the page, so they go first
    .replace(HEAD, () => `${page.head}\n    ${preloads(page)}`)
    .replace(ROOT, () => `<div id="root">${page.html}</div>`);
  const file = path.join(dist, page.file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap());
fs.rmSync(ssr, { recursive: true, force: true });
fs.rmSync(path.join(dist, ".vite"), { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages and sitemap.xml`);
