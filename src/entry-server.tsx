import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.tsx";
import { BUILD_PHASE } from "./build-info";
import { BANNER } from "./config/season";
import { FILES, loaded, NOT_BUILT, type PageModule } from "./pages/table";
import { hiddenHead, pageHead, sitemapXml } from "./seo/head";
import { ADMIN_META, NOT_FOUND_META, PAGES } from "./seo/routes";

// Used only by scripts/prerender.mjs at build time.

const modules = import.meta.glob<PageModule>(["./pages/*.tsx", "./pages/*/*.tsx"], { eager: true });
for (const [key, file] of Object.entries(FILES)) loaded[key] = modules[`./pages/${file}.tsx`].default;

const body = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );

// Hides the promo banner before first paint if this visitor already closed it
const bannerKey = BANNER[BUILD_PHASE].dismissKey;
const bannerScript = `<script>try{if(sessionStorage.getItem("${bannerKey}")==="1"){var s=document.createElement("style");s.textContent='[data-promo="${bannerKey}"]{display:none}';document.head.appendChild(s)}}catch(e){}</script>`;

/** module: the source file whose code this page needs, so the build can preload it */
export type BuiltPage = { file: string; head: string; html: string; module: string };
const source = (key: string) => `src/pages/${FILES[key]}.tsx`;

export function buildPages(): BuiltPage[] {
  const pages = PAGES.map((page) => {
    const html = body(page.path);
    const head = pageHead(page) + (html.includes("data-promo") ? `\n    ${bannerScript}` : "");
    return { file: page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`, head, html, module: source(page.path) };
  });
  return [
    ...pages,
    // Vercel serves this file, with a 404 status, for any URL that has no page
    { file: "404.html", head: hiddenHead(NOT_FOUND_META), html: body("/404"), module: source("*") },
    // The sign-in page depends on the visitor's session, so it renders in the browser only
    { file: "admin.html", head: hiddenHead(ADMIN_META), html: "", module: source("/admin") },
  ];
}

/** Pages that still show the holding note. scripts/prerender.mjs won't let those go live. */
export const notBuilt = NOT_BUILT;

export const sitemap = () => sitemapXml(PAGES);
