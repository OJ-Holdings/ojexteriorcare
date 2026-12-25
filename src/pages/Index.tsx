import { Check } from "lucide-react";
import Acts, { Stars } from "@/components/site/Acts";
import Faqs from "@/components/site/Faqs";
import Film from "@/components/site/Film";
import Page from "@/components/site/Page";
import Photo from "@/components/site/Photo";
import Prices from "@/components/site/Prices";
import Quote from "@/components/site/Quote";
import Reviews from "@/components/site/Reviews";
import { Time } from "@/components/site/Sash";
import Squeegee from "@/components/site/Squeegee";
import Towns from "@/components/site/Towns";
import Viewer from "@/components/site/Viewer";
import { winterFaqs } from "@/config/season";
import { HOME_FAQS } from "@/content/services";
import { useSeasonPhase } from "@/hooks/use-season-phase";

/** One morning at one office in Union Grove, Nov 21. The times are the camera's. */
const MORNING = [
  { at: "7:43 AM", photo: "office-building", ratio: 4 / 3, alt: "A long office building in early light, with a full row of ground floor windows", text: "The whole row, first thing." },
  { at: "10:12 AM", photo: "office-half-clean", ratio: 4 / 3, alt: "Oscar brushing an office window, one pane clear and the next still spotted", text: "Left pane done, right pane next." },
  { at: "11:32 AM", photo: "glass-after", ratio: 4 / 5, alt: "A clear office window with yellow chairs inside and trees reflected in it", text: "You can see the chairs again." },
];
const BUSINESS_FACTS = ["Before you open, in the evening, or on a day you're closed", "One time, monthly or quarterly, with no long-term contract", "$1M general liability, and we'll send the certificate", "Second-story glass from the ground, with a pole"];

const Index = () => {
  const phase = useSeasonPhase();
  return (
    <Page>
      <section className="hero">
        <div className="hero-window">
          <div className="win">
            <div className="pane">
              <Film name="inside" priority hold={2500} />
              <p className="tape">That's Jacob, washing this window.</p>
            </div>
          </div>
        </div>
        <div className="sill hero-sill" aria-hidden />
        <div className="hero-words">
          <h1>
            <span className="shout">
              See out <i>again.</i>
            </span>{" "}
            <span className="lede">Window cleaning and pressure washing around Kenosha, from Oscar and Jacob.</span>
          </h1>
          <Stars />
          <p className="biz-line">
            Insured. Homes, <a href="/commercial">offices and storefronts</a>.
          </p>
          <Acts />
        </div>
      </section>

      <section className="part turn wrap" aria-labelledby="turn-h">
        <div className="turn-head">
          <h2 id="turn-h">Your turn.</h2>
          <p className="say">Drag across the glass. It's a squeegee.</p>
        </div>
        <div className="turn-glass">
          <Squeegee />
        </div>
        <ul className="costs turn-costs">
          <li>
            Up to 10 windows <b>$75 to $125</b>
          </li>
          <li>
            Whole house <b>$150 to $250</b>
          </li>
          <li>
            Minimum per visit <b>$150</b>
          </li>
        </ul>
      </section>

      <section className="part film wrap" aria-labelledby="film-h">
        <div>
          <div className="win">
            <div className="pane">
              <Film name="film" />
            </div>
          </div>
          <div className="sill" aria-hidden />
        </div>
        <div className="film-words">
          <h2 id="film-h">That was one pane. We'll get the rest.</h2>
          <p className="say">Second-story windows from the ground, with a pole. Insides and screens too, if you ask.</p>
          <a className="more" href="/services/window-cleaning">
            More about window cleaning
          </a>
        </div>
      </section>

      <section className="see" id="services" aria-labelledby="see-h">
        <div className="wrap">
          <h2 id="see-h">What else can you see from in there?</h2>
          <Viewer />
          <p>
            <a className="more" href="/our-work">
              See every before and after
            </a>
          </p>
        </div>
      </section>

      <section className="part us wrap" aria-labelledby="us-h">
        <div>
          <div className="win">
            <div className="pane">
              <Photo name="founders" alt="Oscar and Jacob standing outside on a sunny evening" ratio={3 / 4} sizes="(min-width: 1024px) 560px, 66vw" />
            </div>
          </div>
          <div className="sill" aria-hidden />
        </div>
        <div>
          <h2 id="us-h">It's Oscar and Jacob.</h2>
          <p className="say">The O and the J. We both grew up around Kenosha, and we started this in 2025. When you call or text, one of us answers.</p>
          <a className="more" href="/about">
            More about us
          </a>
        </div>
      </section>

      <Reviews />

      <section className="night" aria-labelledby="night-h">
        <div className="wrap">
          <h2 id="night-h">Run a building? We were at this one by 7:43.</h2>
          <p className="say">An office in Union Grove, on a Saturday in November. The times are from our camera.</p>
          <ol className="day" tabIndex={0} aria-label="One morning at an office, in photos">
            {MORNING.map((m) => (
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
          <ul className="facts">
            {BUSINESS_FACTS.map((f) => (
              <li key={f}>
                <Check size={20} strokeWidth={3} aria-hidden /> {f}
              </li>
            ))}
          </ul>
          <p className="night-go">
            <a className="btn btn-go" href="/commercial">
              See commercial work
            </a>
          </p>
        </div>
      </section>

      <Quote />
      <Prices />

      <section className="part ends wrap">
        <Faqs items={[...HOME_FAQS, ...winterFaqs(phase)]} />
        <Towns />
      </section>
    </Page>
  );
};

export default Index;
