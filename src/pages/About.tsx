import Acts, { Stars } from "@/components/site/Acts";
import Film from "@/components/site/Film";
import Page from "@/components/site/Page";
import Photo from "@/components/site/Photo";
import Quote from "@/components/site/Quote";
import Reviews from "@/components/site/Reviews";

const PROMISES = [
  { t: "We show up", d: "When we give you a day and a time, that's when we're there." },
  { t: "We make it right", d: "If something isn't right, tell us and we fix it. No runaround and no excuses." },
  { t: "We quote it once", d: "Quotes are free, and we never charge more than we quote." },
  { t: "We're insured", d: "$1M in general liability. Ask and we'll send the certificate." },
];

const About = () => (
  <Page current="/about">
    <section className="intro">
      <div className="wrap intro-grid">
        <div>
          <h1>Two guys from Kenosha with a pressure washer</h1>
          <p className="lede">We're Oscar and Jacob. We own OJ Exterior Care, and we're the ones who answer when you call.</p>
          <Stars />
          <Acts />
        </div>
        <div>
          <div className="win">
            <div className="pane square">
              <Photo name="founders" alt="Oscar and Jacob, co-owners of OJ Exterior Care" ratio={3 / 4} priority sizes="(min-width: 1024px) 540px, 66vw" />
            </div>
          </div>
          <div className="sill" aria-hidden />
          <p className="cap">Oscar on the left, Jacob on the right.</p>
        </div>
      </div>
    </section>

    <section className="part duo wrap">
      <div>
        <h2>How it started</h2>
        <p className="say">OJ is an O and a J. We both grew up around Kenosha, and in 2025 we started small: a pressure washer, a truck, and a plan to show up on time and leave every surface better than we found it.</p>
        <p className="say">Neighbors told neighbors. Now we wash houses, driveways, decks and windows across southeast Wisconsin and into Illinois.</p>
      </div>
      <div>
        <h2>What you can count on</h2>
        <ul className="lines">
          {PROMISES.map((p) => (
            <li key={p.t}>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="part wrap" aria-labelledby="day-h">
      <h2 id="day-h">On the job</h2>
      <ul className="strip" style={{ "--n": 4 } as React.CSSProperties} tabIndex={0} aria-label="Photos and clips of us working">
        <li>
          <div className="win">
            <div className="pane">
              <Film name="pole-house" />
            </div>
          </div>
          <p className="cap">
            <b>Oscar, on the long pole</b>Kenosha
          </p>
        </li>
        <li>
          <div className="win">
            <div className="pane">
              <Photo name="jacob-scrub" alt="Jacob scrubbing a storefront window" ratio={4 / 5} sizes="(min-width: 1024px) 290px, 60vw" />
            </div>
          </div>
          <p className="cap">
            <b>Jacob, on the scrubber</b>
          </p>
        </li>
        <li>
          <div className="win">
            <div className="pane">
              <Photo name="rig" alt="Our pressure washer and hose reel loaded up for a job" ratio={4 / 5} sizes="(min-width: 1024px) 290px, 60vw" />
            </div>
          </div>
          <p className="cap">
            <b>The rig, loaded</b>
          </p>
        </li>
        <li>
          <div className="win">
            <div className="pane">
              <Photo name="round-lake-sign" alt="Jacob holding a yard sign that says Another home cleaned by OJ" ratio={4 / 5} sizes="(min-width: 1024px) 290px, 60vw" />
            </div>
          </div>
          <p className="cap">
            <b>Another one done</b>Round Lake Park
          </p>
        </li>
      </ul>
    </section>

    <Reviews kind="any" />
    <Quote />
    <div className="tail" />
  </Page>
);

export default About;
