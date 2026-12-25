import mark from "@/assets/logo-mark.webp";
import { BUILD_YEAR } from "@/build-info";
import { CITY_PAGES, EMAIL, LISTINGS, PHONE_DISPLAY, SERVICE_PAGES, SMS, SOCIALS, TEL } from "@/config/business";
import { useClientValue } from "@/hooks/use-client-value";

const Links = ({ title, items }: { title: string; items: { label: string; href: string }[] }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {items.map((l) => (
        <li key={l.href}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  </nav>
);

const Footer = () => {
  const year = useClientValue(() => new Date().getFullYear(), BUILD_YEAR);
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div className="foot-us">
          <a className="brand" href="/">
            <img src={mark} alt="" width={153} height={156} loading="lazy" />
            OJ Exterior Care
          </a>
          <p>House washing, pressure washing and window cleaning. Based in Kenosha, WI. Fully insured, $1M general liability.</p>
          <p className="foot-reach">
            <a href={TEL}>{PHONE_DISPLAY}</a>
            <a href={SMS}>Text us</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
        <Links title="Services" items={[...SERVICE_PAGES, { label: "Commercial", href: "/commercial" }]} />
        <Links title="Towns" items={CITY_PAGES} />
        <Links
          title="More"
          items={[
            { label: "Before and afters", href: "/our-work" },
            { label: "About Oscar and Jacob", href: "/about" },
            ...LISTINGS.map((l) => ({ ...l, label: l.label === "Google" ? "Google reviews" : l.label })),
            ...SOCIALS,
          ]}
        />
      </div>
      <p className="wrap foot-end">
        <span>© {year} OJ Exterior Care</span>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms-of-service">Terms of Service</a>
      </p>
    </footer>
  );
};

export default Footer;
