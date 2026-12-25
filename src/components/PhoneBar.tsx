import { useEffect, useState } from "react";
import { SMS, TEL } from "@/config/business";

const TYPING = "input:not([type=checkbox]):not([type=radio]), textarea, select";

/** Call, text and quote, stuck to the bottom on phones. Out of the way while the quote form is on screen or the keyboard is open. */
const PhoneBar = () => {
  const [form, setForm] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const quote = document.getElementById("quote");
    if (!quote || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setForm(e.isIntersecting));
    io.observe(quote);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const check = () => setTyping(!!document.activeElement?.matches(TYPING));
    const later = () => setTimeout(check, 0);
    document.addEventListener("focusin", check);
    document.addEventListener("focusout", later);
    return () => {
      document.removeEventListener("focusin", check);
      document.removeEventListener("focusout", later);
    };
  }, []);

  return (
    <nav className="bar" data-off={form || typing} aria-label="Contact">
      <a className="btn btn-line" href={TEL}>
        Call
      </a>
      <a className="btn btn-line" href={SMS}>
        Text
      </a>
      <a className="btn btn-go" href="#quote">
        Get a quote
      </a>
    </nav>
  );
};

export default PhoneBar;
