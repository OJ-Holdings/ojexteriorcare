import { useEffect, type RefObject } from "react";

/** The Supabase client is big and only a submit needs it, so it loads on its own. */
export const loadClient = () => import("@/integrations/supabase/client").then((m) => m.supabase!);

/** Fetches the client once someone gets near the form, so submitting never waits on it. */
export function useClientPreload(form: RefObject<HTMLFormElement>) {
  useEffect(() => {
    const el = form.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        loadClient().catch(() => {});
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [form]);
}
