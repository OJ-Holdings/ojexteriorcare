import Page from "@/components/site/Page";
import { Acts } from "@/components/site/Bits";
import Quote from "@/components/site/Quote";
import { SERVICE_PAGES } from "@/config/business";

const NotFound = () => (
  <Page>
    <section className="plain">
      <div className="wrap">
        <h1>We don’t have a page here</h1>
        <p>
          The link may be old. Start at <a href="/">the home page</a>, or go straight to what you need:{" "}
          {SERVICE_PAGES.map((s, i) => (
            <span key={s.href}>
              {i > 0 && ", "}
              <a href={s.href}>{s.label.toLowerCase()}</a>
            </span>
          ))}
          .
        </p>
        <Acts />
      </div>
    </section>
    <Quote />
  </Page>
);

export default NotFound;
