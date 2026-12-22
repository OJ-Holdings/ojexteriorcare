import ContactForm from "@/components/ContactForm";
import Cta from "@/components/site/Cta";
import Page from "@/components/site/Page";
import Photo from "@/components/site/Photo";
import { ReviewPick } from "@/components/site/Reviews";
import { Rating } from "@/components/site/Stars";

const promises = [
  { t: "We show up", d: "When we give you a day and a time, that's when we're there." },
  { t: "We make it right", d: "If something isn't right, tell us and we fix it. No runaround and no excuses." },
  { t: "We quote it once", d: "Quotes are free, and we never charge more than we quote." },
  { t: "We're insured", d: "$1M in general liability. Ask and we'll send the certificate." },
];

const About = () => (
  <Page>
    <section className="tone-dark pt-28 md:pt-40 pb-14 md:pb-24">
      <div className="container grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-9 lg:gap-16 items-center">
        <div>
          <h1 className="h-lg !text-[clamp(2.9rem,1.7rem+4.6vw,5.6rem)] !leading-[0.9]">Two guys from Kenosha with a pressure washer</h1>
          <p className="lede mt-5 max-w-[46ch]">We're Oscar and Jacob. We own OJ Exterior Care, and we're the ones who answer when you call.</p>
          <Cta className="mt-7" />
          <div className="mt-3">
            <Rating />
          </div>
        </div>
        <figure>
          <Photo name="founders" alt="Oscar and Jacob, co-founders of OJ Exterior Care" ratio={3 / 4} priority sizes="(min-width: 1024px) 540px, 62vw" className="rounded-xl w-full aspect-[4/5] object-cover object-top" />
          <figcaption className="small mt-3">Oscar and Jacob, co-founders</figcaption>
        </figure>
      </div>
    </section>

    <section className="tone-paper band">
      <div className="container grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-12 lg:gap-20 items-center">
        <div>
          <h2 className="h-lg">How it started</h2>
          <p className="lede mt-5 max-w-[54ch]">OJ is an O and a J. We both grew up around Kenosha, and in 2025 we started small: a pressure washer, a truck, and a plan to show up on time and leave every surface better than we found it.</p>
          <p className="lede mt-4 max-w-[54ch]">Neighbors told neighbors. Now we wash houses, driveways, decks and windows across southeast Wisconsin and into Illinois.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          <Photo name="rig" alt="Our pressure washer and hose reel loaded up for a job" ratio={4 / 5} sizes="(min-width: 1024px) 280px, 46vw" className="w-full rounded-xl aspect-[4/5] object-cover" />
          <Photo name="jacob-sign" alt="One of us holding a yard sign that says Another home cleaned by OJ" ratio={4 / 5} sizes="(min-width: 1024px) 280px, 46vw" className="w-full rounded-xl aspect-[4/5] object-cover" />
        </div>
      </div>
    </section>

    <section className="tone-white band">
      <div className="container">
        <h2 className="h-lg">What you can count on</h2>
        <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
          {promises.map((p) => (
            <div key={p.t} className="border-t-2 border-fg pt-5 pb-8">
              <h3 className="h-md">{p.t}</h3>
              <p className="txt mt-2">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <ReviewPick kind="any" />
    <ContactForm />
  </Page>
);

export default About;
