import { useEffect } from "react";

// Lets any part of a page fill in step one of the quote form: tap "Windows" in the hero and it's already picked.
const EVENT = "oj:pick";
let waiting: string[] | null = null;

export function pickServices(services: string[]) {
  waiting = services;
  window.dispatchEvent(new Event(EVENT));
}

export function useServicePicks(onPick: (services: string[]) => void) {
  useEffect(() => {
    const take = () => {
      if (!waiting) return;
      onPick(waiting);
      waiting = null;
    };
    take();
    window.addEventListener(EVENT, take);
    return () => window.removeEventListener(EVENT, take);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
