import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import mark from "@/assets/logo-mark.webp";
import { PHONE_DISPLAY, SERVICE_PAGES, SMS, TEL } from "@/config/business";

const LINKS = [
  { label: "Prices", href: "/#pricing" },
  { label: "Our work", href: "/our-work" },
  { label: "Commercial", href: "/commercial" },
  { label: "About us", href: "/about" },
];

const Header = ({ quoteHref = "/#quote", current }: { quoteHref?: string; current?: string }) => {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const drop = useRef<HTMLDetailsElement>(null);

  // The Services list on a computer closes on Escape, or on a click or a Tab to anywhere else
  useEffect(() => {
    const away = (e: Event) => {
      const d = drop.current;
      if (!d?.open || (e instanceof KeyboardEvent ? e.key !== "Escape" : d.contains(e.target as Node))) return;
      d.open = false;
    };
    const kinds = ["pointerdown", "focusin", "keydown"];
    kinds.forEach((k) => document.addEventListener(k, away));
    return () => kinds.forEach((k) => document.removeEventListener(k, away));
  }, []);

  /** The menu has its own step in the browser history, so the phone's Back button closes it instead of leaving */
  const show = () => {
    history.pushState({ menu: true }, "");
    setOpen(true);
  };
  const hide = (goTo?: string) => {
    // A moment after, or the browser puts the old scroll position back over the new one
    if (goTo) window.addEventListener("popstate", () => setTimeout(() => window.location.assign(goTo), 40), { once: true });
    history.back();
  };

  useEffect(() => {
    if (!open) return;
    const shut = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      hide();
      button.current?.focus();
    };
    window.addEventListener("popstate", shut);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", shut);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const follow = (e: MouseEvent) => {
    const link = (e.target as HTMLElement).closest("a");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    hide(link.href);
  };

  return (
    <header className="page top" ref={bar} onBlur={(e) => open && e.relatedTarget && !bar.current?.contains(e.relatedTarget) && hide()}>
      <div className="top-row">
        <a className="brand" href="/">
          <img src={mark} alt="" width={153} height={156} />
          OJ Exterior Care
        </a>
        <nav className="top-nav" aria-label="Main">
          <details className="drop" ref={drop}>
            <summary>Services</summary>
            <div>
              {SERVICE_PAGES.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </details>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={current === l.href ? "page" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="top-acts">
          <a className="num" href={TEL}>
            {PHONE_DISPLAY}
          </a>
          <a className="btn btn-plain" href={SMS}>
            Text
          </a>
          <a className="btn btn-go" href={quoteHref}>
            Get my price
          </a>
        </div>
        <div className="top-phone">
          <a href="/commercial">Commercial</a>
          <button ref={button} type="button" onClick={() => (open ? hide() : show())} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
          </button>
        </div>
      </div>
      {/* Catches a tap anywhere else, so it only closes the menu */}
      {open && <div className="menu-back" aria-hidden onClick={() => hide()} />}
      {open && (
        <nav className="menu" aria-label="Menu" onClick={follow}>
          {[...SERVICE_PAGES, ...LINKS].map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a className="btn btn-go" href={quoteHref}>
            Get my price
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
