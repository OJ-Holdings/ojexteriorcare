import { Check } from "lucide-react";
import Acts, { Stars } from "@/components/site/Acts";
import Faqs from "@/components/site/Faqs";
import Film from "@/components/site/Film";
import Page from "@/components/site/Page";
import Photo from "@/components/site/Photo";
import Quote from "@/components/site/Quote";
import Reviews from "@/components/site/Reviews";
import Sash, { Time } from "@/components/site/Sash";
import { COMMERCIAL_FAQS } from "@/content/services";
import { OFFICE_MORNING, pair } from "@/content/work";
import { winterFaqs } from "@/config/season";
import { useSeasonPhase } from "@/hooks/use-season-phase";

const SERVICES = [
  { t: "Window cleaning", d: "Storefront and office glass, inside and out. Once, monthly or quarterly." },
  { t: "Entryways and awnings", d: "The spot every customer walks through. We need an outdoor spigot on site." },
  { t: "Sidewalks and walkways", d: "Dirt, algae and stains off the approach, done around your open hours." },
];
const FACTS = ["$1M general liability. We send the certificate when you ask.", "Early morning, evening or a day you’re closed. You pick.", "One time, monthly or quarterly, with no long-term contract.", "You deal with Oscar and Jacob, not a call center."];

const Commercial = () => {
  const phase = useSeasonPhase();
  return (
  <Page current="/commercial">
    <section className="intro">
      <div className="wrap intro-grid">
        <div>
          <h1>Commercial window and storefront cleaning</h1>
          <p className="lede">For shops, offices and small buildings in Kenosha, Racine, Milwaukee and Waukesha counties, and in northern Illinois. Insured. We work around your hours, so your customers only see the result.</p>
          <Stars />
          <Acts label="Get a price" />
        </div>
        <div>
          <div className="win">
            <div className="pane square">
              <Film name="office-glass" priority />
            </div>
          </div>
          <div className="sill" aria-hidden />
          <p className="cap">Office glass in Union Grove.</p>
        </div>
      </div>
    </section>

    <section className="part duo even wrap">
      <div>
        <h2>What we do for businesses</h2>
        <ul className="lines">
          {SERVICES.map((s) => (
            <li key={s.t}>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Easy to deal with</h2>
        <ul className="facts day-facts">
          {[...FACTS, ...(phase === "winter" ? ["We’re off for the winter and start back up in spring 2027. You can book that now."] : [])].map((f) => (
            <li key={f}>
              <Check size={20} strokeWidth={3} aria-hidden /> {f}
            </li>
          ))}
        </ul>
        <p className="say">Tell us about the property and we’ll look at it or talk it through. You get a price for that building, not a rate card.</p>
      </div>
    </section>

    <section className="night" aria-labelledby="day-h">
      <div className="wrap">
        <h2 id="day-h">One Saturday in Union Grove</h2>
        <p className="say">We were at this office by 7:43. The times are from our camera, Nov 21.</p>
        <ol className="day" tabIndex={0} aria-label="One Saturday at an office, in photos">
          {OFFICE_MORNING.map((m) => (
            <li key={m.at}>
              <p className="clock">
                <Time at={m.at} />
              </p>
              <div className="win">
                <div className="pane">
                  <Photo name={m.photo} alt={m.alt} ratio={m.ratio} sizes="(min-width: 1024px) 400px, 70vw" />
                </div>
              </div>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="part duo wrap">
      <Sash pair={pair("glass")} />
      <div>
        <h2>Same office, six minutes apart</h2>
        <p className="say">The left pane is done. The right one hadn’t been touched yet, so you can see exactly what came off.</p>
        <h3 className="gap">How high we go</h3>
        <p className="say">We reach second-story glass from the ground with a pole, so there’s no lift parked in front of your door. For a third floor we look first, then tell you yes or no. We’re not a high-rise company.</p>
      </div>
    </section>

    <section className="part wrap" aria-labelledby="more-h">
      <h2 id="more-h">Storefronts and second stories</h2>
      <ul className="strip" style={{ "--n": 4 } as React.CSSProperties} tabIndex={0} aria-label="Storefronts and second-story windows, photos and clips">
        <li>
          <div className="win">
            <div className="pane">
              <Photo name="storefront-pole" alt="Oscar washing tall storefront windows with a pole" ratio={0.865} sizes="(min-width: 1024px) 290px, 60vw" />
            </div>
          </div>
          <p className="cap">
            <b>Storefront</b>Kenosha
          </p>
        </li>
        <li>
          <div className="win">
            <div className="pane">
              <Film name="storefront" />
            </div>
          </div>
          <p className="cap">
            <b>Same place, on video</b>Kenosha
          </p>
        </li>
        <li>
          <div className="win">
            <div className="pane">
              <Photo name="jacob-scrub" alt="Jacob scrubbing a storefront window" ratio={4 / 5} sizes="(min-width: 1024px) 290px, 60vw" />
            </div>
          </div>
          <p className="cap">
            <b>Scrubbing a storefront</b>
          </p>
        </li>
        <li>
          <div className="win">
            <div className="pane">
              <Film name="window-high" />
            </div>
          </div>
          <p className="cap">
            <b>Second story on a house, from the ground</b>Pleasant Prairie
          </p>
        </li>
      </ul>
    </section>

    <Quote business />
    <Reviews kind="any" />
    <section className="part ends one wrap">
      <Faqs items={[...COMMERCIAL_FAQS, ...winterFaqs(phase).slice(0, 1)]} />
    </section>
  </Page>
  );
};

export default Commercial;
