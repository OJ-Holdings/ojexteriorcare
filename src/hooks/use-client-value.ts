import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * A value only the browser knows (today's date, session storage). While React attaches to the
 * prerendered HTML it uses `prerendered`, then re-renders at once with the browser's value.
 */
export function useClientValue<T extends string | number | boolean>(client: () => T, prerendered: T): T {
  return useSyncExternalStore(subscribe, client, () => prerendered);
}
