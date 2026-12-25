import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

// The prerender has no layout step, and React warns about layout effects there
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The quote forms are in the prerendered HTML, so on a slow phone someone can start filling one in
 * before React is running. This hands React what they already typed and ticked, which it would
 * otherwise wipe. Returns true once React is running: keep the submit button disabled until then,
 * or the browser would send the form itself and the request would be lost.
 */
export function usePrerenderedForm(
  form: RefObject<HTMLFormElement>,
  restore: (typed: Record<string, string>, ticked: Record<string, boolean>) => void,
): boolean {
  const [ready, setReady] = useState(false);
  useBrowserLayoutEffect(() => {
    const typed: Record<string, string> = {};
    const ticked: Record<string, boolean> = {};
    for (const el of Array.from(form.current?.elements ?? [])) {
      if (el instanceof HTMLInputElement && el.type === "checkbox") ticked[el.name] = el.checked;
      else if (el instanceof HTMLInputElement && el.type === "radio") {
        if (el.checked) typed[el.name] = el.value;
      } else if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
        if (el.value) typed[el.name] = el.value;
      }
    }
    restore(typed, ticked);
    setReady(true);
    // Once, when React takes over the page
  }, []);
  return ready;
}
