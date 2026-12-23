import { Check } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { CITY_PAGES } from "@/config/business";
import { PRICES, SERVICES, service } from "@/content/services";
import { CLIPS, pair } from "@/content/work";
import Clip from "./site/Clip";
import Compare from "./site/Compare";
import Cta from "./site/Cta";
import Faqs from "./site/Faqs";
import { ClipRow } from "./site/HomeSections";
import Page from "./site/Page";
import PairFigure from "./site/PairFigure";
import { ReviewPick } from "./site/Reviews";
import { Rating } from "./site/Stars";

const ServicePage = ({ path }: { path: string }) => {
  const s = service(path);
  const price = PRICES.find((p) => p.name === s.priceRow)!;
  const heroPair = "pair" in s.hero ? pair(s.hero.pair) : null;
  const heroClip = "clip" in s.hero ? CLIPS[s.hero.clip] : null;
  return (
    <Page>
      <section className="tone-dark pt-28 md:pt-40 pb-14 md:pb-24">
        <div className="container grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-9 lg:gap-16 items-center">
          <div>
            <h1 className="h-lg !text-[clamp(2.7rem,1.7rem+4vw,5.2rem)] !leading-[0.92]">{s.h1}</h1>
            <p className="lede mt-5 max-w-[48ch]">{s.lede}</p>
            <Cta className="mt-7" />
            <div className="mt-3">
              <Rating />
            </div>
          </div>
          {heroPair && (
            <div>
              <Compare pair={heroPair} priority sizes="(min-width: 1024px) 560px, 62vw" />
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
        <div className="container grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-12 lg:gap-20">
          <div>
            <h2 className="h-lg">{s.problem.title}</h2>
            {s.problem.text.map((t) => (
              <p key={t} className="lede mt-5 max-w-[58ch]">
                {t}
              </p>
            ))}
          </div>
          <div className="panel rounded-xl p-6 md:p-9 self-start">
            <h2 className="h-md">What it costs</h2>
            <p className="font-display font-extrabold text-[2.6rem] leading-none mt-3 hot">{price.price}</p>
            <ul className="mt-4">
              {price.lines.map((l) => (
                <li key={l} className="border-t rule py-2.5">
                  {l}
                </li>
              ))}
            </ul>
            <p className="small border-t rule pt-3">$150 minimum per visit. We never charge more than we quote.</p>
            <h2 className="h-md mt-8">What you get</h2>
            <ul className="mt-3 space-y-2.5">
              {s.includes.map((i) => (
                <li key={i} className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 mt-0.5 text-[hsl(95_52%_32%)]" strokeWidth={3} aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="tone-white band">
        <div className="container">
          <h2 className="h-lg">{s.pairs.length > 1 ? "More before and afters" : "Before and after"}</h2>
          <div className={`mt-8 md:mt-11 grid gap-8 md:gap-6 ${s.pairs.length === 1 ? "max-w-[820px]" : s.pairs.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {s.pairs.map((slug) => (
              <PairFigure key={slug} pair={pair(slug)} ratio={s.pairs.length === 1 ? 1.5 : s.pairs.length === 3 ? 1 : 1.15} sizes="(min-width: 768px) 600px, 62vw" />
            ))}
          </div>
          <p className="mt-9">
            <a href="/our-work" className="a">
              See all our work
            </a>
          </p>
        </div>
      </section>

      <ClipRow clips={s.clips} title="Watch us work" />
      <ReviewPick kind={s.review} tone="tone-paper" />
      <Faqs items={s.faqs} tone="tone-white" />
      <section className="tone-paper pb-16 pt-14">
        <div className="container grid sm:grid-cols-2 gap-10">
          <div>
            <h2 className="h-md">Other things we clean</h2>
            <ul className="mt-2 flex flex-wrap gap-x-6">
              {[...SERVICES.filter((o) => o.path !== path), { path: "/commercial", name: "Commercial" }].map((o) => (
                <li key={o.path}>
                  <a href={o.path} className="a inline-block py-2">
                    {o.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-md">Where we work</h2>
            <ul className="mt-2 flex flex-wrap gap-x-6">
              {CITY_PAGES.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="a inline-block py-2">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ContactForm />
    </Page>
  );
};

export default ServicePage;
