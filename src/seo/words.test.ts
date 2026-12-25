// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import type { SeasonPhase } from "@/config/season";

// What Jacob never wants on the site, checked on every prerendered page in all three seasons.
// Privacy and Terms are left out: their wording is fixed.

const season = vi.hoisted(() => ({ phase: "winter" }));
vi.mock("@/integrations/supabase/client", () => import("@/integrations/supabase/client.prerender"));
vi.mock("@/build-info", () => ({
  get BUILD_PHASE() {
    return season.phase as SeasonPhase;
  },
  BUILD_YEAR: 2026,
}));

const BANNED: [string, RegExp][] = [
  ["an em dash", /\u2014/],
  ["same day next to quote", /\bsame[- ]day\b[^.?!\n]{0,60}\bquotes?\b|\bquotes?\b[^.?!\n]{0,60}\bsame[- ]day\b/i],
  ["upcharge", /\bupcharges?\b/i],
  ["extra to come", /\bextra to come\b/i],
  ["any height", /\bany height\b/i],
  ["high-rise", /\bhigh[- ]rises?\b/i],
  ["PSI", /\bpsi\b/i],
  ["GPM", /\bgpm\b/i],
  ["a street address", /\b\d{3,5} \d{1,3}(st|nd|rd|th)\b/i],
  ["No deposit, without who it's for", /\bno deposit\b(?! for homeowners\b)/i],
  ["filler", /\b(trusted|top-rated|elevate|transform|pro-grade|passionate|look no further)\b/i],
  ["1 to 2 hours", /\b1 to 2 hours\b/i],
];
const LEGAL = ["privacy-policy.html", "terms-of-service.html"];

/** Everything a person can read or have read to them */
const words = (html: string) =>
  [html.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<\/?(p|li|h\d|div|section|dt|dd|summary|figcaption|label|span|b)\b[^>]*>/g, " \n ").replace(/<[^>]+>/g, ""), ...[...html.matchAll(/(?:alt|aria-label|title|placeholder|content)="([^"]*)"/g)].map((m) => m[1])]
    .join("\n")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/[^\S\n]+/g, " ");

const { buildPages } = await import("@/entry-server");

describe.each(["winter", "off", "lastcall"])("wording, season %s", (phase) => {
  season.phase = phase;
  const pages = buildPages().filter((p) => p.html && !LEGAL.includes(p.file));

  it("renders this season", () => {
    const home = pages.find((p) => p.file === "index.html")!.html;
    expect(home).toContain({ winter: "Lock in your spring 2027 spot", off: "Now booking spring 2027", lastcall: "Last call on window cleaning" }[phase]);
  });
  it.each(BANNED)("never says %s", (_name, pattern) => {
    for (const p of pages) expect(pattern.exec(words(p.head + p.html))?.[0], p.file).toBeUndefined();
  });
  it("never uses the made-up showcase photos", () => {
    for (const p of pages) for (const [, url] of (p.head + p.html).matchAll(/([^\s"',]+\.(?:avif|webp|jpe?g|png|mp4))/g)) expect(url.split("/").pop(), p.file).not.toMatch(/^wash-/);
  });
});

it("catches what it's looking for", () => {
  const hits = (t: string) => BANNED.filter(([, re]) => re.test(t)).map(([n]) => n);
  expect(hits("Quotes come back the same day.")).toHaveLength(1);
  expect(hits("No deposit. Ever.")).toHaveLength(1);
  expect(hits("Find us at 1234 56th St.")).toHaveLength(1);
  expect(hits("No deposit for homeowners. Same spot, same day. The upside of a clean deck.")).toEqual([]);
});
