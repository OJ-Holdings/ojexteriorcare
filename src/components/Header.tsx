import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-dark.webp";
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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="page top">
      <div className="top-row">
        <a className="brand" href="/">
          <img src={logo} alt="" width={243} height={285} />
          OJ Exterior Care
        </a>
        <nav className="top-nav" aria-label="Main">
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
          <button ref={button} type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="menu" aria-label="Menu" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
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
