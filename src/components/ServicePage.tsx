import type { ReactNode } from "react";
import { CITY_PAGES } from "@/config/business";
import { GOOGLE_REVIEWS_URL, reviewFor } from "@/content/reviews";
import { PRICES, service } from "@/content/services";
import { headline } from "@/seo/routes";
import BeforeAfter from "./site/BeforeAfter";
import { Acts, Faqs, Rating, Said, Ticks } from "./site/Bits";
import Clip from "./site/Clip";
import Page from "./site/Page";
import Quote from "./site/Quote";

type Props = {
  path: string;
  /** Who said it, when it shouldn't be the longest review of this kind */
  review?: string;
  /** Sits under the prices */
  priceNote?: ReactNode;
  /** Goes in the towns paragraph, before the links */
  towns: string;
};

const ServicePage = ({ path, review, priceNote, towns }: Props) => {
  const s = service(path);
  const row = PRICES.find((p) => p.name === s.priceRow)!;
  return (
    <Page>
      <section className="hero hero-ba">
        {"pair" in s.hero && <BeforeAfter slug={s.hero.pair} sizes="(min-width: 900px) 52vw, 70vw" priority />}
        <div className="hero-words">
          <h1>{headline(path)}</h1>
          <p>{s.lede}</p>
          <Rating />
          <Acts />
        </div>
      </section>

      <section className="method" aria-labelledby="method-h">
        <div className="wrap method-grid">
          <div>
            <h2 id="method-h">{s.problem.title}</h2>
            {s.problem.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <h3>What’s included</h3>
            <Ticks items={s.includes} />
          </div>
          {s.clips[0] && <Clip name={s.clips[0]} />}
        </div>
      </section>

      <section className="work" aria-labelledby="work-h">
        <div className="wrap head">
          <h2 id="work-h">More of our own jobs</h2>
          <p>
            Drag the line, or <a href="/our-work">see all of them</a>.
          </p>
        </div>
        <div className="work-two">
          {s.pairs.map((p) => (
            <BeforeAfter key={p} slug={p} sizes="(min-width: 900px) 50vw, 70vw" />
          ))}
        </div>
      </section>

      <section className="cost" aria-labelledby="cost-h">
        <div className="wrap cost-grid">
          <div>
            <h2 id="cost-h">What it costs</h2>
            {priceNote}
          </div>
          <ul>
            {row.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="reviews" aria-label="A review">
        <div className="wrap">
          <Said name={review ?? reviewFor(s.review)} big />
          <a href={GOOGLE_REVIEWS_URL}>Read the rest on Google</a>
        </div>
      </section>

      <section className="ask" aria-labelledby="ask-h">
        <div className="wrap ask-grid">
          <div>
            <h2 id="ask-h">Questions</h2>
          </div>
          <Faqs items={s.faqs} />
        </div>
      </section>

      <section className="nearby" aria-labelledby="near-h">
        <div className="wrap">
          <h2 id="near-h">Where we do it</h2>
          <p>{towns}</p>
          <ul>
            {CITY_PAGES.map((c) => (
              <li key={c.href}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Quote preset={[s.pick]} title={s.ask} />
    </Page>
  );
};

export default ServicePage;
