import logo from "@/assets/logo.png";
import { BUILD_YEAR } from "@/build-info";
import { useClientValue } from "@/hooks/use-client-value";
import { CITY_PAGES, EMAIL, PHONE_DISPLAY, SERVICE_PAGES, SOCIALS, TEL } from "@/config/business";

const Column = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
  <div>
    <h2 className="h-sm mb-3">{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} className="inline-block py-1.5 text-dim hover:text-ember transition-colors">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  const year = useClientValue(() => new Date().getFullYear(), BUILD_YEAR);
  return (
  <footer className="tone-dark border-t rule pt-14 pb-28 md:pb-12">
    <div className="container">
      <div className="grid gap-10 grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <img src={logo} alt="OJ Exterior Care" width={256} height={256} loading="lazy" decoding="async" className="h-20 w-auto mb-4" />
          <p className="txt max-w-[34ch]">House washing, pressure washing and window cleaning across southeast Wisconsin and northern Illinois. Owned and run by Oscar and Jacob in Kenosha.</p>
          <p className="mt-4">
            <a href={TEL} className="font-display font-extrabold text-[1.9rem] leading-none hover:text-ember transition-colors">
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="mt-1">
            <a href={`mailto:${EMAIL}`} className="inline-block py-1.5 text-dim hover:text-ember transition-colors">
              {EMAIL}
            </a>
          </p>
        </div>
        <Column title="Services" links={[...SERVICE_PAGES, { label: "Commercial", href: "/commercial" }]} />
        <Column title="Areas" links={CITY_PAGES} />
        <Column title="More" links={[{ label: "Our work", href: "/our-work" }, { label: "About us", href: "/about" }, ...SOCIALS]} />
      </div>
      <div className="mt-12 pt-6 border-t rule flex flex-wrap gap-x-6 gap-y-2 small">
        <span>&copy; {year} OJ Exterior Care. All rights reserved.</span>
        <a href="/privacy-policy" className="hover:text-ember">Privacy Policy</a>
        <a href="/terms-of-service" className="hover:text-ember">Terms of Service</a>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
