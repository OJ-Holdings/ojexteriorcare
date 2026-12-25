import { useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import Film from "@/components/site/Film";
import Page from "@/components/site/Page";
import { photoThumb } from "@/components/site/media";
import Quote from "@/components/site/Quote";
import Reviews from "@/components/site/Reviews";
import Sash from "@/components/site/Sash";
import Acts from "@/components/site/Acts";
import { CLIPS, KIND_LABEL, pair, PAIRS, type ClipName, type WorkKind } from "@/content/work";

type Filter = "all" | WorkKind;
const FILTERS: Filter[] = ["all", "house", "windows", "driveway", "patio", "deck", "walkway"];
const FIRST = PAIRS[0].slug;
/** The list and the big window share this, so the hidden one never downloads a second size */
const SIZES = "(min-width: 1024px) 520px, 66vw";
const REEL: ClipName[] = ["pole-house", "grafton", "brush", "deck-wash"];

const OurWork = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(FIRST);
  const [shut, setShut] = useState(false);
  const shown = filter === "all" ? PAIRS : PAIRS.filter((p) => p.kind === filter);

  const pick = (f: Filter) => {
    setFilter(f);
    setShut(false);
    setOpen((f === "all" ? PAIRS : PAIRS.filter((p) => p.kind === f))[0].slug);
  };

  /** Opening one closes the one above it, so hold the tapped row still under the finger */
  const show = (slug: string, e: MouseEvent<HTMLButtonElement>) => {
    const row = e.currentTarget;
    const top = row.getBoundingClientRect().top;
    flushSync(() => {
      setShut(slug === open && !shut);
      setOpen(slug);
    });
    window.scrollBy({ top: row.getBoundingClientRect().top - top, behavior: "instant" });
  };

  return (
    <Page current="/our-work">
      <section className="intro slim">
        <div className="wrap">
          <h1>Before and after, on real jobs</h1>
          <p className="lede">Our photos, from our jobs in Wisconsin and northern Illinois. The times are from the camera. Pick a job, then slide the window up.</p>
          <Acts />
        </div>
      </section>

      <section className="wrap" aria-label="Jobs">
        <div className="chips" role="group" aria-label="Show">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => pick(f)}>
              {f === "all" ? "Everything" : f === "house" ? "Houses" : KIND_LABEL[f]}
            </button>
          ))}
        </div>
        <div className="work">
          <ul className="jobs">
            {shown.map((p) => (
              <li key={p.slug}>
                <button type="button" className="job" aria-expanded={open === p.slug && !shut} onClick={(e) => show(p.slug, e)}>
                  <img src={photoThumb(`${p.slug}-after`)} alt="" width={168} height={168} loading="lazy" decoding="async" />
                  <span>
                    <strong>{p.title}</strong>
                    <span>{p.town}</span>
                  </span>
                  {(p.when ?? p.days) && (
                    <span className="job-when">
                      {(p.when ?? p.days)!.from}
                      <em>{(p.when ?? p.days)!.to}</em>
                    </span>
                  )}
                </button>
                {open === p.slug && !shut && (
                  <div className="job-open">
                    <Sash pair={p} sizes={SIZES} priority={p.slug === FIRST} />
                    {(p.when || p.note) && <p className="note">{p.when ? `${p.when.day}, 2026` : p.note}</p>}
                  </div>
                )}
              </li>
            ))}
            <li>
              <a className="more" href="/commercial">
                Offices and shops are on the commercial page
              </a>
            </li>
          </ul>
          <div className="work-window">
            <Sash key={open} pair={pair(open)} sizes={SIZES} priority={open === FIRST} />
            <p className="cap">
              <b>{pair(open).title}</b>
              {pair(open).town}
              {pair(open).when && `, ${pair(open).when!.day}, 2026`}
              {pair(open).note && `. ${pair(open).note}`}
            </p>
          </div>
        </div>
      </section>

      <section className="part wrap" aria-labelledby="watch-h">
        <h2 id="watch-h">Watch us work</h2>
        <ul className="strip" style={{ "--n": REEL.length } as React.CSSProperties} tabIndex={0} aria-label="Clips from our jobs">
          {REEL.map((name) => (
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
      </section>

      <Reviews kind="house" />
      <Quote />
      <div className="tail" />
    </Page>
  );
};

export default OurWork;
