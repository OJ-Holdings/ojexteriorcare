import { ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { city } from "@/content/cities";
import { service } from "@/content/services";
import { CLIPS, pair } from "@/content/work";
import Clip from "./site/Clip";
import Compare from "./site/Compare";
import Cta from "./site/Cta";
import Faqs from "./site/Faqs";
import { ClipRow } from "./site/HomeSections";
import Page from "./site/Page";
import PairFigure from "./site/PairFigure";
import { Rating } from "./site/Stars";

const LocationPage = ({ path }: { path: string }) => {
  const c = city(path);
  const heroPair = "pair" in c.hero ? pair(c.hero.pair) : null;
  const heroClip = "clip" in c.hero ? CLIPS[c.hero.clip] : null;
  return (
    <Page>
      <section className="tone-dark pt-28 md:pt-40 pb-14 md:pb-24">
        <div className="container grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-9 lg:gap-16 items-center">
          <div>
            <h1 className="h-lg !text-[clamp(2.7rem,1.7rem+4vw,5.2rem)] !leading-[0.92]">{c.h1}</h1>
            <p className="lede mt-5 max-w-[48ch]">{c.lede}</p>
            <Cta className="mt-7" />
            <div className="mt-3 flex flex-wrap items-center gap-x-6">
              <Rating />
              <span className="small">Fully insured</span>
            </div>
          </div>
          {heroPair && (
            <div>
              <Compare pair={heroPair} priority ratio={1} sizes="(min-width: 1024px) 560px, 62vw" />
              <p className="small mt-3">
                {heroPair.title}, {heroPair.town}. Drag the handle.
              </p>
            </div>
          )}
          {heroClip && (
            <div className="w-full max-w-[440px] lg:justify-self-end">
              <Clip clip={heroClip} priority />
              <p className="small mt-3">
                {heroClip.title}, {heroClip.town}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="tone-paper band">
        <div className="container">
          <h2 className="h-lg max-w-[18ch]">{c.homesTitle}</h2>
          <p className="lede mt-4 max-w-[54ch]">{c.homesIntro}</p>
          <div className="mt-9 md:mt-12 grid md:grid-cols-2 gap-x-16">
            {c.homes.map((h) => (
              <div key={h.title} className="border-t-2 border-fg pt-5 pb-9" data-rv>
                <h3 className="h-md">{h.title}</h3>
                <p className="txt mt-3 max-w-[54ch]">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tone-white band">
        <div className="container">
          <h2 className="h-lg max-w-[18ch]">{c.workTitle}</h2>
          <p className="lede mt-4 max-w-[54ch]">{c.workIntro}</p>
          <div className={`mt-8 md:mt-11 grid gap-8 md:gap-6 ${c.pairs.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {c.pairs.map((slug) => (
              <PairFigure key={slug} pair={pair(slug)} ratio={c.pairs.length === 3 ? 1 : 1.15} />
            ))}
          </div>
        </div>
      </section>

      <section className="tone-paper band">
        <div className="container grid lg:grid-cols-2 gap-14 lg:gap-20">
          <div>
            <h2 className="h-lg">Services and prices</h2>
            <ul className="mt-7 border-t-2 border-fg">
              {c.services.map((row) => {
                const s = service(row.path);
                return (
                  <li key={row.path} className="border-b rule">
                    <a href={row.path} className="group flex items-center justify-between gap-5 py-4">
                      <span>
                        <span className="h-sm block group-hover:text-hot transition-colors">{s.name}</span>
                        <span className="txt !text-base">{row.note}</span>
                      </span>
                      <ArrowRight className="w-5 h-5 shrink-0 hot" aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="small mt-4">$150 minimum per visit. We never charge more than we quote.</p>
          </div>
          <div>
            <h2 className="h-lg">{c.areasTitle}</h2>
            <dl className="mt-7 border-t-2 border-fg">
              {c.areas.map((a) => (
                <div key={a.name} className="border-b rule py-4">
                  <dt className="h-sm">{a.name}</dt>
                  <dd className="txt !text-base mt-1">{a.places}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ClipRow clips={c.clips} title="How we work" />
      <Faqs items={c.faqs} title={`${c.city} questions`} tone="tone-white" />
      <ContactForm />
    </Page>
  );
};

export default LocationPage;
