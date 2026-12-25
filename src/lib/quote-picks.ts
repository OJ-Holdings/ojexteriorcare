import { useEffect, useSyncExternalStore } from "react";
import { SERVICE_LABEL } from "@/content/quote";

// The running list of what someone wants cleaned. Any part of a page can add to it; the quote form
// starts from it, and the phone bar shows it. It lasts from page to page until the tab closes.
const EVENT = "oj:pick";
const NONE: string[] = [];
const KEY = "oj_picks";

function saved(): string[] {
  try {
    const list: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) && list.length ? list.filter((s) => typeof s === "string" && s in SERVICE_LABEL) : NONE;
  } catch {
    return NONE; // no storage here (the prerender, or private browsing)
  }
}
let picks = saved();
const readers = new Set<() => void>();

/** The form saying what's ticked in it */
export function notePicks(next: string[]) {
  picks = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // it still works on this page
  }
  readers.forEach((r) => r());
}

/** Any other part of the page changing the list. The form follows along. */
export function pickServices(next: string[]) {
  notePicks(next);
  window.dispatchEvent(new Event(EVENT));
}

export const togglePick = (service: string) => pickServices(picks.includes(service) ? picks.filter((p) => p !== service) : [...picks, service]);

const subscribe = (reader: () => void) => {
  readers.add(reader);
  return () => void readers.delete(reader);
};
export const usePicks = () => useSyncExternalStore(subscribe, () => picks, () => NONE);

/** `arriving` is true for the list they came in with, before anything is tapped on this page */
export function useServicePicks(onPick: (services: string[], arriving: boolean) => void) {
  useEffect(() => {
    const take = () => onPick(picks, false);
    if (picks.length) onPick(picks, true);
    window.addEventListener(EVENT, take);
    return () => window.removeEventListener(EVENT, take);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Scrolls to the form, gently unless the visitor asked for less motion */
export function goToQuote() {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("quote")?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
}
