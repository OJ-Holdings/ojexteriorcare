import Cta from "@/components/site/Cta";
import Page from "@/components/site/Page";
import { SERVICE_PAGES } from "@/config/business";

const NotFound = () => (
  <Page quoteHref="/#contact" floating={false}>
    <section className="tone-dark min-h-[80svh] pt-40 pb-20 flex items-center">
      <div className="container">
        <h1 className="h-xl max-w-[11ch]">This page got washed away</h1>
        <p className="lede mt-5 max-w-[44ch]">There's nothing at this address. Try one of these, or just call us.</p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {[{ label: "Home", href: "/" }, { label: "Our work", href: "/our-work" }, ...SERVICE_PAGES].map((l) => (
            <li key={l.href}>
              <a href={l.href} className="a inline-block py-2">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Cta href="/#contact" className="mt-7" />
      </div>
    </section>
  </Page>
);

export default NotFound;
