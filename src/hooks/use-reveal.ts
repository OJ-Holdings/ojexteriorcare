import { useEffect } from "react";

/**
 * Fades sections marked data-rv in as they scroll into view. The page is fully visible in the
 * prerendered HTML; only parts still below the screen when JavaScript starts are hidden first,
 * so nothing flashes and nothing stays hidden if a script fails.
 */
export function useReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = (el: Element) => {
      el.classList.add("rv-in");
      el.classList.remove("rv-wait");
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const waiting = Array.from(document.querySelectorAll("[data-rv]")).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    for (const el of waiting) {
      el.classList.add("rv-wait");
      io.observe(el);
    }
    return () => {
      io.disconnect();
      waiting.forEach(show);
    };
  }, []);
}
