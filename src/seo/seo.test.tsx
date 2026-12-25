// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { buildPages, sitemap } from "@/entry-server";
import { CITIES } from "@/content/cities";
import { PAIRS } from "@/content/work";
import { FILES } from "@/pages/table";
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
    expect(Object.keys(FILES).filter((r) => r !== "/admin" && r !== "*").sort()).toEqual(PAGES.map((p) => p.path).sort());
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

describe("city pages", () => {
  const sentences = (c: (typeof CITIES)[number]) =>
    [c.lede, c.homesIntro, ...c.homes.map((h) => h.text), ...c.faqs.map((f) => f.a)].map((t) => t.split(c.city).join("CITY"));

  it("says something different about every city", () => {
    const all = CITIES.flatMap(sentences);
    expect(new Set(all).size).toBe(all.length);
  });

  it("never claims to be local outside Kenosha", () => {
    for (const c of CITIES.filter((c) => c.city !== "Kenosha")) {
      const html = pages.find((p) => p.file === `${c.path.slice(1)}.html`)!.html;
      expect(html).toContain(`serving ${c.city}`);
      expect(html.toLowerCase()).not.toMatch(new RegExp(`local to ${c.city}|${c.city}'s own|our ${c.city} office|based in ${c.city}[^?]`, "i"));
    }
  });
});

describe("copy", () => {
  it("has no em dashes, and shows every before and after in the gallery", () => {
    const legal = ["privacy-policy.html", "terms-of-service.html"];
    for (const p of publicPages.filter((p) => !legal.includes(p.file))) expect(p.html).not.toContain("\u2014");
    const gallery = pages.find((p) => p.file === "our-work.html")!.html;
    for (const p of PAIRS) expect(gallery).toContain(`${p.slug}-after`);
  });
});
