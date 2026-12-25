import { Check } from "lucide-react";
import { CITY_PAGES } from "@/config/business";
import { PRICES, SERVICES, service } from "@/content/services";
import { CLIPS, pair } from "@/content/work";
import Acts, { Stars } from "./site/Acts";
import Faqs from "./site/Faqs";
import Film from "./site/Film";
import Page from "./site/Page";
import Push from "./site/Push";
import Quote from "./site/Quote";
import Reviews from "./site/Reviews";
import Sash from "./site/Sash";
import Squeegee from "./site/Squeegee";

const Clips = ({ names }: { names: (typeof SERVICES)[number]["clips"] }) => (
  <ul className="strip" style={{ "--n": names.length } as React.CSSProperties} tabIndex={0} aria-label="Clips from our jobs">
    {names.map((name) => (
      <li key={name}>
        <div className="win">
          <div className="pane">
            <Film name={name} />
          </div>
        </div>
        <p className="cap">
          <b>{CLIPS[name].title}</b>
          {CLIPS[name].town}
        </p>
      </li>
    ))}
  </ul>
);

const ServicePage = ({ path }: { path: string }) => {
  const s = service(path);
  const price = PRICES.find((p) => p.name === s.priceRow)!;
  const windows = path === "/services/window-cleaning";
  const driveway = path === "/services/driveway-pressure-washing";
  return (
    <Page>
      <section className="intro">
        <div className="wrap intro-grid">
          <div>
            <h1>{s.h1}</h1>
            <p className="lede">{s.lede}</p>
            <Stars />
            <Acts />
          </div>
          <div>{windows ? <Squeegee priority /> : "pair" in s.hero && <Sash pair={pair(s.hero.pair)} shape={1} sizes="(min-width: 1024px) 540px, 66vw" priority />}</div>
        </div>
      </section>

      {windows && (
        <section className="part film solo wrap" aria-label="Us washing windows">
          <div>
            <div className="win">
              <div className="pane">
                <Film name="film" />
              </div>
            </div>
            <div className="sill" aria-hidden />
          </div>
        </section>
      )}

      <section className="part duo wrap">
        <div>
          <h2>{s.problem.title}</h2>
          {s.problem.text.map((t) => (
            <p key={t} className="say">
              {t}
            </p>
          ))}
          <h3 className="gap">What you get</h3>
          <ul className="tight">
            {s.includes.map((i) => (
              <li key={i}>
                <Check size={18} strokeWidth={3} aria-hidden /> {i}
              </li>
            ))}
          </ul>
        </div>
        <div className="price-box">
          <h2>What it costs</h2>
          <p className="big">{price.price}</p>
          <ul className="costs">
            {price.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
            {!price.lines.some((l) => l.includes("minimum")) && <li>$150 minimum per visit</li>}
          </ul>
          <p className="note">The quote is free, and we never charge more than we quote.</p>
          <a className="btn btn-go" href="#quote">
            Get my price
          </a>
        </div>
      </section>

      {driveway && (
        <Push title="That’s one pass.">
          <p className="say">The dark part is years of dirt. The pale part is the concrete that was under it.</p>
        </Push>
      )}

      {windows ? (
        <section className="see" aria-labelledby="more-h">
          <div className="wrap duo">
            <Sash pair={pair(s.pairs[0])} />
            <div>
              <h2 id="more-h">Then look at the sill.</h2>
              <p className="say">A house in Round Lake Park, Oct 23, with six minutes between the photos. We wipe down the sill and the frame along with the glass.</p>
              <a className="more" href="/our-work">
                See every before and after
              </a>
            </div>
          </div>
        </section>
      ) : (
        <section className="see" aria-labelledby="more-h">
          <div className="wrap row-part">
          <h2 id="more-h">Slide these up</h2>
          <ul className={`cards ${{ 2: "two", 4: "four" }[s.pairs.length] ?? ""}`}>
            {s.pairs.map(pair).map((p) => (
              <li key={p.slug}>
                <Sash pair={p} shape={1} sizes="(min-width: 1024px) 580px, 66vw" />
                <p className="cap">
                  <b>{p.title}</b>
                  {p.town}
                  {p.when && `, ${p.when.day}`}
                  {p.note && `. ${p.note}`}
                </p>
              </li>
            ))}
          </ul>
          <a className="more" href="/our-work">
            See every before and after
          </a>
          </div>
        </section>
      )}

      <section className={`part wrap ${s.clips.length < 3 ? "watch" : ""}`} aria-labelledby="watch-h">
        <div>
          <h2 id="watch-h">Watch us work</h2>
          <p className="say">Short clips from our own jobs.</p>
        </div>
        <Clips names={s.clips} />
      </section>

      <Reviews kind={s.review} />
      <Quote preset={[s.pick]} title={s.ask} />

      <section className="part ends wrap">
        <Faqs items={s.faqs} />
        <div>
          <h2>Other things we clean</h2>
          <ul className="links">
            {[...SERVICES.filter((o) => o.path !== path), { path: "/commercial", name: "Commercial" }].map((o) => (
              <li key={o.path}>
                <a href={o.path}>{o.name}</a>
              </li>
            ))}
          </ul>
          <h2 className="gap">Where we work</h2>
          <ul className="links">
            {CITY_PAGES.map((c) => (
              <li key={c.href}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
};

export default ServicePage;
