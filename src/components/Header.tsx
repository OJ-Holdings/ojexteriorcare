import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import mark from "@/assets/logo-mark.webp";
import { PHONE_DISPLAY, SERVICE_PAGES, TEL } from "@/config/business";
import { useClientValue } from "@/hooks/use-client-value";
import { pageKey } from "@/pages/table";

const LINKS = [
  { label: "Prices", href: "/#prices" },
  { label: "Our work", href: "/our-work" },
  { label: "Commercial", href: "/commercial" },
  { label: "About", href: "/about" },
];
/** Pages with no quote form of their own */
const NO_FORM = ["/privacy-policy", "/terms-of-service", "/admin", "*"];

const Header = () => {
  const { pathname } = useLocation();
  const quote = NO_FORM.includes(pageKey(pathname)) ? "/#quote" : "#quote";
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const drop = useRef<HTMLDetailsElement>(null);
  const ready = useClientValue(() => true, false);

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
  const here = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <header className="top" ref={bar} onBlur={(e) => open && e.relatedTarget && !bar.current?.contains(e.relatedTarget) && hide()}>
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
                <a key={l.href} href={l.href} aria-current={here(l.href)}>
                  {l.label}
                </a>
              ))}
            </div>
          </details>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={here(l.href)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="top-acts">
          <a className="top-num" href={TEL}>
            {PHONE_DISPLAY}
          </a>
          <a className="btn btn-go" href={quote}>
            Get a free quote
          </a>
        </div>
        <button className="top-menu" ref={button} type="button" disabled={!ready} onClick={() => (open ? hide() : show())} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={28} aria-hidden /> : <Menu size={28} aria-hidden />}
        </button>
      </div>
      {/* Catches a tap anywhere else, so it only closes the menu */}
      {open && <div className="menu-back" aria-hidden onClick={() => hide()} />}
      {open && (
        <nav className="menu" aria-label="Menu" onClick={follow}>
          {[...SERVICE_PAGES, ...LINKS].map((l) => (
            <a key={l.href} href={l.href} aria-current={here(l.href)}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
