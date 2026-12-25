import logo from "@/assets/logo-dark.webp";
import { BUILD_YEAR } from "@/build-info";
import { CITY_PAGES, EMAIL, PHONE_DISPLAY, SERVICE_PAGES, SOCIALS, TEL } from "@/config/business";
import { useClientValue } from "@/hooks/use-client-value";

const Column = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  const year = useClientValue(() => new Date().getFullYear(), BUILD_YEAR);
  return (
    <footer className="page foot">
      <div className="wrap">
        <div className="foot-cols">
          <div className="foot-brand">
            <img src={logo} alt="OJ Exterior Care" width={243} height={285} loading="lazy" decoding="async" />
            <p>
              <a href={TEL}>{PHONE_DISPLAY}</a>
              <br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <br />
              Kenosha, Wisconsin
            </p>
          </div>
          <Column title="Services" links={[...SERVICE_PAGES, { label: "Commercial", href: "/commercial" }]} />
          <Column title="Towns" links={CITY_PAGES} />
          <Column title="OJ" links={[{ label: "Our work", href: "/our-work" }, { label: "Prices", href: "/#pricing" }, { label: "About us", href: "/about" }]} />
          <Column title="Follow along" links={SOCIALS} />
        </div>
        <div className="foot-end">
          <span>&copy; {year} OJ Exterior Care</span>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-of-service">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
