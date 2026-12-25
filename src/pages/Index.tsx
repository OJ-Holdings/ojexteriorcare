import { GOOGLE_REVIEWS_URL, REVIEW_COUNT } from "@/content/reviews";
import { HOME_FAQS, HOME_SERVICES } from "@/content/services";
import { winterFaqs } from "@/config/season";
import { useSeasonPhase } from "@/hooks/use-season-phase";
import { headline } from "@/seo/routes";
import BeforeAfter from "@/components/site/BeforeAfter";
import { Acts, Faqs, Rating, Said } from "@/components/site/Bits";
import Intro from "@/components/site/Intro";
import Page from "@/components/site/Page";
import Photo from "@/components/site/Photo";
import Quote from "@/components/site/Quote";
import Squeegee from "@/components/site/Squeegee";
import Towns from "@/components/site/Towns";

const HALF = "(min-width: 900px) 50vw, 70vw";
const THIRD = "(min-width: 900px) 33vw, 70vw";

const Index = () => {
  const winter = winterFaqs(useSeasonPhase()).slice(0, 1);
  return (
    <Page>
      <section className="hero hero-home">
        <div className="hero-photo">
          <Photo name="deck-crew" alt="One of us in an orange shirt washing a dark deck behind a gray house" ratio={4 / 5} sizes="(min-width: 900px) 52vw, 70vw" priority />
        </div>
        <div className="hero-words">
          <h1>
            {/* Each part stays on one line, so it never breaks in the middle of a service */}
            {headline("/")
              .split(/(?<=,) | (?=and )/)
              .map((part, i) => (
                <span key={part}>
                  {i > 0 && " "}
                  <span className="keep">{part}</span>
                </span>
              ))}
          </h1>
          <p>We’re Oscar and Jacob. You’ll talk to one of us, get a price usually within the hour, and never pay more than we quote. Northern Illinois too.</p>
          <Rating />
          <Acts />
        </div>
      </section>

      <section className="work" aria-labelledby="work-h">
        <div className="wrap head">
          <h2 id="work-h">Same spot, same day.</h2>
          <p>Drag the line. The times are from the camera.</p>
        </div>
        <BeforeAfter slug="deck-il" className="ba-lead" sizes="(min-width: 900px) 100vw, 133vw" />
        <div className="work-two">
          <BeforeAfter slug="deck-kenosha" sizes={HALF} start={46} />
          <BeforeAfter slug="siding-corner" sizes={HALF} start={48} />
        </div>
        <div className="work-three">
          <BeforeAfter slug="curve" sizes={THIRD} start={55} />
          <BeforeAfter slug="walk-ac" sizes={THIRD} start={50} />
          <BeforeAfter slug="front" sizes={THIRD} start={70} />
        </div>
        <p className="wrap more">
          <a href="/our-work">See every before and after</a>
        </p>
      </section>

      <section className="prices" id="prices" aria-labelledby="prices-h">
        <div className="wrap">
          <h2 id="prices-h">What we clean, and what it costs</h2>
          <ul className="list">
            {HOME_SERVICES.map((s) => (
              <li key={s.href}>
                <a href={s.href}>
                  <Photo name={s.photo} alt={s.alt} ratio={s.ratio} sizes="(min-width: 900px) 340px, 130px" />
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.text}</p>
                  </div>
                  <b>{s.price}</b>
                </a>
              </li>
            ))}
          </ul>
          <div className="prices-notes">
            <p>There’s a $150 minimum per visit, so small jobs usually go together, like a patio and a walkway.</p>
            <p>
              Oil stains are $75 to $200 and rust stains are $75 to $175. Both are on <a href="/services/driveway-pressure-washing">the driveway page</a>.
            </p>
            <p>Gutters or a roof? Ask us, we look at those one at a time.</p>
          </div>
        </div>
      </section>

      <section className="shop" aria-labelledby="shop-h">
        <Photo name="storefront-pole" alt="One of us in an orange shirt scrubbing a tall storefront window with a pole" ratio={0.87} sizes={HALF} />
        <div>
          <h2 id="shop-h">Got a shop or an office?</h2>
          <p>Storefront and office glass, entryways and sidewalks. One time or on a schedule, before you open or after you close. You get a written quote by email.</p>
          <a className="btn btn-line" href="/commercial">
            Commercial cleaning
          </a>
        </div>
      </section>

      <section className="squeegee" aria-labelledby="sq-h">
        <Squeegee />
      </section>

      <section className="us" aria-labelledby="us-h">
        <Intro sizes="(min-width: 900px) 60vw, 70vw" />
        <div className="us-words">
          <h2 id="us-h">Oscar and Jacob</h2>
          <p>We’re two friends from Kenosha who own this company together. Call and one of us picks up.</p>
          <p>We drive a truck, we’re insured with $1M in general liability, and we stand behind every job. If something isn’t right, we come back and fix it free.</p>
          <p>
            <a href="/about">More about us</a>
          </p>
        </div>
        <div className="us-two">
          <Photo name="jacob-scrub" alt="Jacob scrubbing a storefront window with a pink scrubber on a pole" ratio={4 / 5} sizes="(min-width: 900px) 30vw, 70vw" />
        </div>
      </section>

      <section className="reviews" aria-labelledby="reviews-h">
        <div className="wrap">
          <h2 id="reviews-h">What people said after</h2>
          <Said name="Daisy Genz" big />
          <div className="reviews-row">
            <Said name="Chris Statema" />
            <Said name="Karla Piehl" />
            <Said name="Amy Adamson" />
          </div>
          <a className="btn btn-line" href={GOOGLE_REVIEWS_URL}>
            Read all {REVIEW_COUNT} on Google
          </a>
        </div>
      </section>

      <section className="how" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h">How it works</h2>
          <ol>
            <li>
              <h3>You send a photo, an address or a call</h3>
              <p>Whatever’s easiest for you. The form, a text and a phone call all reach the two of us.</p>
            </li>
            <li>
              <h3>We answer with a price</h3>
              <p>Usually within the hour, by call or text, whichever you like. We never charge more than we quote.</p>
            </li>
            <li>
              <h3>We put you on the calendar and do the work</h3>
              <p>Nobody needs to be home for outside work, as long as we can reach an outdoor spigot. No deposit for homeowners.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="where" aria-labelledby="where-h">
        <div className="wrap">
          <h2 id="where-h">Where we work</h2>
          <Towns />
        </div>
      </section>

      <section className="ask" aria-labelledby="ask-h">
        <div className="wrap ask-grid">
          <h2 id="ask-h">Questions people ask us</h2>
          <Faqs items={[...winter, ...HOME_FAQS]} />
        </div>
      </section>

      <Quote />
    </Page>
  );
};

export default Index;
