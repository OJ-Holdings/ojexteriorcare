import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { PHONE_DISPLAY, TEL } from "@/config/business";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Our work", href: "/our-work" },
  { label: "Prices", href: "/#pricing" },
  { label: "Commercial", href: "/commercial" },
  { label: "About", href: "/about" },
];

const Header = ({ quoteHref = "/#contact" }: { quoteHref?: string }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`w-full tone-dark transition-colors duration-200 ${scrolled || open ? "!bg-carbon shadow-[0_1px_0_hsl(var(--line))]" : "!bg-transparent"}`}>
      <div className="container flex items-center justify-between gap-4 h-[68px] md:h-20">
        <a href="/" className="flex items-center gap-3 shrink-0" aria-label="OJ Exterior Care home">
          <img src={logo} alt="" width={256} height={256} className="h-12 md:h-14 w-auto" />
          <span className="font-display font-extrabold uppercase text-[1.3rem] md:text-[1.45rem] leading-none text-fg">OJ Exterior Care</span>
        </a>
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="font-semibold text-fg hover:text-ember transition-colors py-2">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 lg:gap-5">
          <a href={TEL} className="hidden lg:flex items-center gap-2 font-semibold text-fg hover:text-ember transition-colors">
            <Phone className="w-4 h-4 text-ember" aria-hidden /> {PHONE_DISPLAY}
          </a>
          <a href={quoteHref} className="btn btn-hot !min-h-[46px] !px-5 !text-[1.1rem] hidden sm:inline-flex">
            Free quote
          </a>
          <a href={TEL} aria-label="Call OJ Exterior Care" className="lg:hidden w-12 h-12 grid place-items-center text-fg">
            <Phone className="w-6 h-6 text-ember" />
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="lg:hidden w-12 h-12 -mr-2.5 grid place-items-center text-fg">
            {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden container pb-6 max-h-[calc(100dvh-68px)] overflow-y-auto" aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-t rule py-3.5 font-display font-extrabold uppercase text-[1.9rem] leading-none text-fg">
              {l.label}
            </a>
          ))}
          <a href={quoteHref} onClick={() => setOpen(false)} className="btn btn-hot w-full mt-4">
            Get my free quote
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
