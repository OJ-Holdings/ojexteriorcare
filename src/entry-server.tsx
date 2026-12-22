import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.tsx";
import { BUILD_PHASE } from "./build-info";
import { BANNER } from "./config/season";
import { hiddenHead, pageHead, sitemapXml } from "./seo/head";
import { ADMIN_META, NOT_FOUND_META, PAGES } from "./seo/routes";

// Used only by scripts/prerender.mjs at build time.

const body = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );

// Hides the promo banner before first paint if this visitor already closed it
const bannerKey = BANNER[BUILD_PHASE].dismissKey;
const bannerScript = `<script>try{if(sessionStorage.getItem("${bannerKey}")==="1"){var s=document.createElement("style");s.textContent='[data-promo="${bannerKey}"]{display:none}';document.head.appendChild(s)}}catch(e){}</script>`;

export type BuiltPage = { file: string; head: string; html: string };

export function buildPages(): BuiltPage[] {
  const pages = PAGES.map((page) => {
    const html = body(page.path);
    const head = pageHead(page) + (html.includes("data-promo") ? `\n    ${bannerScript}` : "");
    return { file: page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`, head, html };
  });
  return [
    ...pages,
    // Vercel serves this file, with a 404 status, for any URL that has no page
    { file: "404.html", head: hiddenHead(NOT_FOUND_META), html: body("/404") },
    // The sign-in page depends on the visitor's session, so it renders in the browser only
    { file: "admin.html", head: hiddenHead(ADMIN_META), html: "" },
  ];
}

export const sitemap = () => sitemapXml(PAGES);
