import { GOOGLE_REVIEWS_URL, reviewFor } from "@/content/reviews";
import { city, type Nearby } from "@/content/cities";
import { PRICES, service } from "@/content/services";
import { SERVICE_PAGES } from "@/config/business";
import { headline } from "@/seo/routes";
import BeforeAfter from "./site/BeforeAfter";
import { Acts, Faqs, Rating, Said } from "./site/Bits";
import Clip from "./site/Clip";
import Page from "./site/Page";
import Photo from "./site/Photo";
import Quote from "./site/Quote";

const HALF = "(min-width: 900px) 50vw, 70vw";
const Job = ({ job }: { job: Nearby }) => {
  if ("pair" in job) return <BeforeAfter slug={job.pair} sizes={HALF}>{job.text}</BeforeAfter>;
  if ("clip" in job) return <Clip name={job.clip} caption={job.text} />;
  return (
    <figure className="clip">
      <Photo name={job.photo} alt={job.alt} ratio={job.ratio} sizes={HALF} />
      <figcaption>
        <b>{job.town}</b>
        <span>{job.text}</span>
      </figcaption>
    </figure>
  );
};

/** What a service is called and costs. Walkways have a price before they have a page. */
const row = (path: string) => PRICES.find((p) => p.name === (path === "/services/walkway-cleaning" ? "Sidewalk and walkway" : service(path).priceRow))!;

const TownPage = ({ path, review }: { path: string; review?: string }) => {
  const c = city(path);
  return (
    <Page>
      <section className="hero hero-ba">
        {"pair" in c.hero && <BeforeAfter slug={c.hero.pair} sizes="(min-width: 900px) 52vw, 70vw" priority />}
        <div className="hero-words">
          <h1>{headline(path)}</h1>
          <p>{c.lede}</p>
          <Rating />
          <Acts />
        </div>
      </section>

      <section className="homes" aria-labelledby="homes-h">
        <div className="wrap">
          <div className="head">
            <h2 id="homes-h">{c.homesTitle}</h2>
            <p>{c.homesIntro}</p>
          </div>
          <div className="homes-list">
            {c.homes.map((h) => (
              <div key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="work" aria-labelledby="work-h">
        <div className="wrap head">
          <h2 id="work-h">{c.workTitle}</h2>
          <p>{c.workIntro}</p>
        </div>
        <div className="work-two">
          {[...c.nearby, ...(c.elsewhere ?? [])].map((job, i) => (
            <Job key={i} job={job} />
          ))}
        </div>
        <p className="wrap more">
          <a href="/our-work">See every before and after</a>
        </p>
      </section>

      <section className="rates" aria-labelledby="rates-h">
        <div className="wrap">
          <h2 id="rates-h">Prices in {c.city}</h2>
          <ul>
            {c.services.map((s) => (
              <li key={s.path}>
                <a href={s.path}>{SERVICE_PAGES.find((x) => x.href === s.path)!.label}</a>
                <span>{s.note}</span>
                <b>{row(s.path).price}</b>
              </li>
            ))}
          </ul>
          <p>
            There’s a $150 minimum per visit. For a store or an office, see <a href="/commercial">commercial cleaning</a>.
          </p>
        </div>
      </section>

      <section className="reviews" aria-label="A review">
        <div className="wrap">
          <Said name={review ?? reviewFor(c.review)} big />
          <a href={GOOGLE_REVIEWS_URL}>Read the rest on Google</a>
        </div>
      </section>

      <section className="places" aria-labelledby="places-h">
        <div className="wrap">
          <h2 id="places-h">{c.areasTitle}</h2>
          <dl>
            {c.areas.map((a) => (
              <div key={a.name}>
                <dt>{a.name}</dt>
                <dd>{a.places}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ask" aria-labelledby="ask-h">
        <div className="wrap ask-grid">
          <h2 id="ask-h">{c.city} questions</h2>
          <Faqs items={c.faqs} />
        </div>
      </section>

      <Quote title={`Get your ${c.city} price`} />
    </Page>
  );
};

export default TownPage;
