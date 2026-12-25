import Acts from "@/components/site/Acts";
import Page from "@/components/site/Page";
import Photo from "@/components/site/Photo";
import { SERVICE_PAGES } from "@/config/business";

const NotFound = () => (
  <Page quoteHref="/#quote" promo={false}>
    <section className="intro">
      <div className="wrap intro-grid">
        <div>
          <h1>Nothing here but clean glass</h1>
          <p className="lede">There’s no page at this address. Try one of these, or just call us.</p>
          <ul className="links">
            {[{ label: "Home", href: "/" }, { label: "Our work", href: "/our-work" }, { label: "Commercial", href: "/commercial" }, ...SERVICE_PAGES].map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <Acts href="/#quote" />
        </div>
        <div>
          <div className="win">
            <div className="pane square">
              <Photo name="casement-row" alt="Three clean windows reflecting a flower garden" ratio={1} priority sizes="(min-width: 1024px) 540px, 66vw" />
            </div>
          </div>
          <div className="sill" aria-hidden />
        </div>
      </div>
    </section>
  </Page>
);

export default NotFound;
