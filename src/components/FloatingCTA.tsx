import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { TEL } from "@/config/business";

/** Quote and call buttons pinned to the bottom on phones. Steps aside once the form itself is on screen. */
const FloatingCTA = ({ href = "#contact" }: { href?: string }) => {
  const [past, setPast] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const form = href.startsWith("#") ? document.querySelector(href) : null;
    if (!form || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setAtForm(e.isIntersecting || e.boundingClientRect.top < 0));
    io.observe(form);
    return () => io.disconnect();
  }, [href]);

  const visible = past && !atForm;
  return (
    <div className={`fixed bottom-0 inset-x-0 z-50 md:hidden transition-[transform,visibility] duration-200 ${visible ? "" : "translate-y-full invisible"}`}>
      <div className="tone-dark flex gap-3 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-1px_0_hsl(var(--line))]">
        <a href={href} className="btn btn-hot flex-1">
          Get my free quote
        </a>
        <a href={TEL} className="btn btn-line !px-4" aria-label="Call OJ Exterior Care">
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
};

export default FloatingCTA;
