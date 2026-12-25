import { useEffect, useSyncExternalStore } from "react";

// The running list of what someone wants cleaned. Any part of a page can add to it; the quote form
// starts from it, and the phone bar shows it.
const EVENT = "oj:pick";
const NONE: string[] = [];
let picks = NONE;
const readers = new Set<() => void>();

/** The form saying what's ticked in it */
export function notePicks(next: string[]) {
  picks = next;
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

export function useServicePicks(onPick: (services: string[]) => void) {
  useEffect(() => {
    const take = () => onPick(picks);
    if (picks.length) take();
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
