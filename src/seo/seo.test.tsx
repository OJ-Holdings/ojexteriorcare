// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { buildPages, sitemap } from "@/entry-server";
import { CITY_PAGES, SERVICE_PAGES, SITE_URL } from "@/config/business";
import { PAGES, pageUrl } from "@/seo/routes";
import appSource from "@/App.tsx?raw";

// Same swap the prerender build makes (see vite.config.ts)
vi.mock("@/integrations/supabase/client", () => import("@/integrations/supabase/client.prerender"));

const pages = buildPages();
const publicPages = pages.filter((p) => p.head.includes('rel="canonical"'));

describe("page tags", () => {
  it("uses the www address everywhere", () => {
    expect(SITE_URL).toBe("https://www.ojexteriorcare.com");
    for (const p of publicPages) expect(p.head + p.html).not.toContain("https://ojexteriorcare.com");
  });

  it("gives every page its own title, description and canonical", () => {
    for (const key of ["title", "description", "path"] as const) {
      expect(new Set(PAGES.map((p) => p[key])).size).toBe(PAGES.length);
    }
    for (const p of PAGES) expect(p.description.length).toBeLessThanOrEqual(165);
  });

  it("has a real page behind every route, and a listing for every public route", () => {
    const routes = [...appSource.matchAll(/<Route path="([^"*]+)"/g)].map((m) => m[1]);
    expect(routes.filter((r) => r !== "/admin").sort()).toEqual(PAGES.map((p) => p.path).sort());
  });
});

describe("prerendered HTML", () => {
  it.each(publicPages.map((p) => [p.file, p] as const))("%s has one h1 and its text", (_file, p) => {
    expect(p.html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(p.html).toContain("(262) 515-3083");
    expect(p.html).not.toContain("This page got pressure-washed away");
  });

  it("links every city and service page from the footer", () => {
    for (const p of publicPages) {
      const footer = p.html.slice(p.html.indexOf("<footer"));
      for (const link of [...CITY_PAGES, ...SERVICE_PAGES]) expect(footer).toContain(`href="${link.href}"`);
    }
  });

  it("keeps the FAQ answers in the home page HTML", () => {
    expect(pages[0].html).toContain("We can remove most oil stains");
  });

  it("carries valid schema with a logo and our profiles", () => {
    for (const p of publicPages) {
      const json = /ld\+json">([\s\S]*?)<\/script>/.exec(p.head)![1];
      const business = JSON.parse(json)["@graph"][0];
      expect(business.logo.url).toBe(`${SITE_URL}/logo.png`);
      expect(business.sameAs).toContain("https://www.facebook.com/ojexteriorcarewi");
    }
  });
});

describe("what search engines may see", () => {
  it("lists every public page in the sitemap and nothing else", () => {
    const locs = [...sitemap().matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toEqual(PAGES.map((p) => pageUrl(p.path)));
    expect(locs.join()).not.toContain("admin");
  });

  it("keeps the 404 page and /admin out of search", () => {
    for (const file of ["404.html", "admin.html"]) {
      expect(pages.find((p) => p.file === file)!.head).toContain("noindex");
    }
  });
});
