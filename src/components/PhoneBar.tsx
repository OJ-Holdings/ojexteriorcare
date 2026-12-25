import { useEffect, useState } from "react";
import { MessageSquare, Phone } from "lucide-react";
import { SMS, TEL } from "@/config/business";
import { SERVICE_LABEL } from "@/content/quote";
import { usePicks } from "@/lib/quote-picks";

/** Call, text and quote, pinned to the bottom on phones. Steps aside while the page's own buttons or the form are on screen. */
const PhoneBar = ({ href, list }: { href: string; /** Show what they've picked. The business form doesn't use it. */ list: boolean }) => {
  const [on, setOn] = useState(false);
  const picks = usePicks();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const acts = document.querySelector("[data-acts]");
    const form = document.getElementById("quote");
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target, e.isIntersecting);
      const past = !acts || acts.getBoundingClientRect().top < 0;
      setOn(past && ![...seen.values()].some(Boolean));
    });
    for (const el of [acts, form]) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <nav className="bar" data-on={on} aria-label="Contact">
      {list && picks.length > 0 && (
        <p className="bar-list">
          <b>Your list:</b> {picks.map((p, i) => (i ? SERVICE_LABEL[p].toLowerCase() : SERVICE_LABEL[p])).join(", ")}
        </p>
      )}
      <div className="bar-row">
        <a className="btn btn-plain" href={TEL}>
          <Phone size={18} aria-hidden /> Call
        </a>
        <a className="btn btn-plain" href={SMS}>
          <MessageSquare size={18} aria-hidden /> Text
        </a>
        <a className="btn btn-go" href={href}>
          Get my price
        </a>
      </div>
    </nav>
  );
};

export default PhoneBar;
