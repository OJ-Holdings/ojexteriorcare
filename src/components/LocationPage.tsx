import { city, type Nearby } from "@/content/cities";
import { PRICES, SERVICES } from "@/content/services";
import { CLIPS, pair } from "@/content/work";
import Acts, { Stars } from "./site/Acts";
import Faqs from "./site/Faqs";
import Film from "./site/Film";
import Page from "./site/Page";
import Photo from "./site/Photo";
import Quote from "./site/Quote";
import Reviews from "./site/Reviews";
import Sash from "./site/Sash";

const media = (j: Nearby | { pair: string } | { clip: string }) => ("pair" in j ? j.pair : "clip" in j ? j.clip : j.photo);

/** One job from this area: a before and after, a clip or a photo, always with its town */
const Job = ({ job, deep }: { job: Nearby; /** Some windows in this row have times on the sill, so this one gets a sill as tall */ deep: boolean }) => {
  const town = "pair" in job ? pair(job.pair).town : "clip" in job ? CLIPS[job.clip].town : job.town;
  return (
    <li>
      {"pair" in job ? (
        <Sash pair={pair(job.pair)} shape={1} sizes="(min-width: 1024px) 400px, 66vw" />
      ) : (
        <>
          <div className="win">
            <div className="pane square">{"clip" in job ? <Film name={job.clip} /> : <Photo name={job.photo} alt={job.alt} ratio={job.ratio} sizes="(min-width: 1024px) 400px, 66vw" />}</div>
          </div>
          {deep ? (
            <div className="sill deep times">
              <p>{"clip" in job ? "On video" : (job.sill ?? "After")}</p>
            </div>
          ) : (
            <div className="sill" aria-hidden />
          )}
        </>
      )}
      <p className="cap">
        <b>{town}</b>
        {job.text}
      </p>
    </li>
  );
};

const LocationPage = ({ path }: { path: string }) => {
  const c = city(path);
  const heroPair = "pair" in c.hero ? pair(c.hero.pair) : null;
  const heroClip = "clip" in c.hero ? CLIPS[c.hero.clip] : null;
  const all = [...c.nearby, ...(c.elsewhere ?? [])];
  const jobs = all.filter((j) => media(j) !== media(c.hero)); // the one at the top isn’t shown twice
  const heroText = all.find((j) => media(j) === media(c.hero))?.text;
  return (
    <Page>
      <section className="intro">
        <div className="wrap intro-grid">
          <div>
            <h1>{c.h1}</h1>
            <p className="lede">{c.lede}</p>
            <Stars />
            <Acts />
          </div>
          <div>
            {heroPair && <Sash pair={heroPair} shape={1} sizes="(min-width: 1024px) 540px, 66vw" priority />}
            {heroClip && (
              <>
                <div className="win">
                  <div className="pane square">
                    <Film name={(c.hero as { clip: keyof typeof CLIPS }).clip} priority />
                  </div>
                </div>
                <div className="sill" aria-hidden />
              </>
            )}
            <p className="cap">
              <b>{(heroPair ?? heroClip)!.town}</b>
              {heroText ?? (heroPair ?? heroClip)!.title}
            </p>
          </div>
        </div>
      </section>

      <section className="part duo wrap">
        <div>
          <h2>{c.homesTitle}</h2>
          <p className="say">{c.homesIntro}</p>
        </div>
        <ul className="lines">
          {c.homes.map((h) => (
            <li key={h.title}>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="part wrap row-part" aria-labelledby="jobs-h">
        <h2 id="jobs-h">{c.workTitle}</h2>
        <p className="say">{c.workIntro}</p>
        <ul className={`cards ${jobs.length === 4 ? "four" : jobs.length % 3 ? "two" : ""}`}>
          {jobs.map((j) => (
            <Job key={media(j)} job={j} deep={jobs.some((x) => "pair" in x)} />
          ))}
        </ul>
        <a className="more" href="/our-work">
          See every before and after
        </a>
      </section>

      <section className="part duo even wrap">
        <div>
          <h2>Services and prices</h2>
          <ul className="lines">
            {c.services.map((s) => {
              const info = SERVICES.find((x) => x.path === s.path)!;
              return (
                <li key={s.path}>
                  <a href={s.path}>
                    <span>
                      <h3>{info.name}</h3>
                      <p>{s.note}</p>
                    </span>
                    <b>{PRICES.find((p) => p.name === info.priceRow)!.price}</b>
                    <span aria-hidden>&rsaquo;</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="note">$150 minimum per visit. The quote is free.</p>
        </div>
        <div>
          <h2>{c.areasTitle}</h2>
          <ul className="lines">
            {c.areas.map((a) => (
              <li key={a.name}>
                <h3>{a.name}</h3>
                <p>{a.places}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Reviews kind={c.review} />
      <Quote />
      <section className="part ends one wrap">
        <Faqs items={c.faqs} title={`${c.city} questions`} />
      </section>
    </Page>
  );
};

export default LocationPage;
