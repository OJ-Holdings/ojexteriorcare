import { useState } from "react";
import { ArrowRight, Snowflake } from "lucide-react";
import { AREAS, CITY_PAGES } from "@/config/business";
import { isWinterPhase, serviceTag } from "@/config/season";
import { PRICES, SERVICES } from "@/content/services";
import { CLIPS, pair, type ClipName } from "@/content/work";
import { useSeasonPhase } from "@/hooks/use-season-phase";
import Clip from "./Clip";
import Compare from "./Compare";
import Cta from "./Cta";
import HeroMedia from "./HeroMedia";
import Photo from "./Photo";
import { Rating } from "./Stars";

export const HomeHero = () => (
  <section className="tone-dark relative isolate overflow-hidden min-h-[92svh] md:min-h-[min(88svh,860px)] flex items-end">
    <HeroMedia />
    <div className="container relative z-10 pt-56 pb-10 md:pb-20">
      <h1 className="h-xl">
        <span className="block">Clean siding. </span>
        <span className="block">Clear windows. </span>
        <span className="block">Bright concrete.</span>
      </h1>
      <p className="lede mt-5 max-w-[46ch] !text-fg">House washing, window cleaning and pressure washing for homes and businesses from Milwaukee down to Lake County, Illinois.</p>
      <Cta className="mt-7" />
      <div className="mt-4 flex flex-wrap items-center gap-x-6">
        <Rating />
        <span className="small !text-fg/85">Fully insured. Replies usually within the hour.</span>
      </div>
    </div>
  </section>
);

const TABS = ["siding-meter", "driveway-oil", "patio-pergola", "deck-il", "walk-brick"].map(pair);
const TAB_LABEL: Record<string, string> = { house: "Siding", driveway: "Driveway", patio: "Patio", deck: "Deck", walkway: "Walkway" };

export const Results = () => {
  const [active, setActive] = useState(0);
  const p = TABS[active];
  return (
    <section id="results" className="tone-paper band">
      <div className="container grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-16 gap-y-7 items-center">
        <div>
          <h2 className="h-lg">Drag it. That's one visit.</h2>
          <p className="lede mt-4 max-w-[42ch]">Real jobs, shot on our phones. Same spot before and after, nothing edited.</p>
          <div className="mt-6 lg:mt-9 flex flex-wrap gap-2" role="group" aria-label="Pick a surface">
            {TABS.map((t, i) => (
              <button
                key={t.slug}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`min-h-[46px] px-4 rounded-lg font-display font-extrabold uppercase text-[1.2rem] leading-none border-2 transition-colors ${i === active ? "bg-carbon border-carbon text-white" : "border-fg/25 hover:border-fg"}`}
              >
                {TAB_LABEL[t.kind]}
              </button>
            ))}
          </div>
          <p className="mt-9 hidden lg:block">
            <a href="/our-work" className="a">
              See all our before and afters
            </a>
          </p>
        </div>
        <div>
          <Compare key={p.slug} pair={p} ratio={Math.max(1, Math.min(p.ratio, 1.2))} sizes="(min-width: 1024px) 680px, 92vw" />
          <p className="small mt-3">
            {p.title}, {p.town}
          </p>
          <p className="mt-4 lg:hidden">
            <a href="/our-work" className="a">
              See all our before and afters
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export const ServiceCards = () => {
  const phase = useSeasonPhase();
  return (
    <section id="services" className="tone-white band">
      <div className="container">
        <h2 className="h-lg max-w-[16ch] mb-9 md:mb-12">What we clean</h2>
        <ul className="grid md:grid-cols-6 gap-x-6 gap-y-4 md:gap-y-12">
          {SERVICES.map((s, i) => {
            const tag = serviceTag(phase, s.kind);
            return (
              <li key={s.path} className={i < 2 ? "md:col-span-3" : "md:col-span-2"} data-rv>
                <a href={s.path} className="group grid grid-cols-[118px_1fr] gap-4 md:block">
                  <div className={`overflow-hidden rounded-xl aspect-square ${i < 2 ? "md:aspect-[16/10]" : "md:aspect-[4/3]"}`}>
                    <Photo name={s.photo.name} alt={s.photo.alt} ratio={s.photo.ratio} sizes={i < 2 ? "(min-width: 768px) 600px, 118px" : "(min-width: 768px) 400px, 118px"} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <div className="md:mt-5">
                    <h3 className="h-md group-hover:text-hot transition-colors">{s.name}</h3>
                    <p className="font-semibold mt-1">
                      {s.from}
                      {tag && <span className="ml-3 inline-flex items-center gap-1.5 small whitespace-nowrap"><Snowflake className="w-3.5 h-3.5" aria-hidden />{tag}</span>}
                    </p>
                    <p className="txt mt-1.5 md:mt-2 max-w-[44ch] !text-base">{s.card}</p>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 md:mt-14 border-t-2 border-fg pt-5 grid md:grid-cols-[auto_1fr_auto] gap-x-8 gap-y-2 items-baseline">
          <h3 className="h-md">Business or building?</h3>
          <p className="txt">Storefront glass, office windows, entryways and walks, once or on a schedule.</p>
          <a href="/commercial" className="a inline-flex items-center gap-1.5">
            Commercial cleaning <ArrowRight className="w-4 h-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
};

export const ClipRow = ({ clips, title, text, tone = "tone-dark" }: { clips: ClipName[]; title: string; text?: string; tone?: string }) => (
  <section className={`${tone} band`}>
    <div className="container">
      <h2 className="h-lg max-w-[18ch]">{title}</h2>
      {text && <p className="lede mt-4 max-w-[52ch]">{text}</p>}
      <ul className={`snap-row mt-8 md:mt-11 md:grid md:mx-0 md:px-0 md:gap-5 ${clips.length > 3 ? "md:grid-cols-4" : clips.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 md:max-w-[820px]"}`}>
        {clips.map((c) => {
          const clip = CLIPS[c];
          return (
            <li key={c} className="w-[72vw] max-w-[320px] md:w-auto md:max-w-none">
              <Clip clip={clip} />
              <p className="h-sm mt-3">{clip.title}</p>
              {clip.town && <p className="small">{clip.town}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export const Prices = () => {
  const winter = isWinterPhase(useSeasonPhase());
  return (
    <section id="pricing" className="tone-white band">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-x-20 gap-y-4 items-end mb-8 md:mb-12">
          <h2 className="h-lg max-w-[14ch]">Prices, before you call</h2>
          <div className="txt">
            <p>$150 minimum per visit. Size, condition and access set the final number, and we never charge more than we quote.</p>
            {winter && (
              <p className="mt-2 font-semibold text-fg flex items-start gap-2">
                <Snowflake aria-hidden className="w-4 h-4 shrink-0 mt-1" />
                Spring 2027 dates booked by Feb 28 get 10% off these rates.
              </p>
            )}
          </div>
        </div>
        <ul className="grid lg:grid-cols-2 gap-x-20 border-t-2 border-fg">
          {PRICES.map((r) => (
            <li key={r.name} className="border-b rule py-4 md:py-5 grid grid-cols-[1fr_auto] gap-x-6 items-baseline">
              <h3 className="h-sm">{r.href ? <a href={r.href} className="hover:text-hot underline decoration-2 decoration-fg/20 underline-offset-4">{r.name}</a> : r.name}</h3>
              <p className="font-display font-extrabold text-[1.55rem] leading-none text-right">{r.price}</p>
              <p className="small col-span-2 mt-1.5">{r.lines.join(". ")}.</p>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-hot mt-9">
          Get my exact price
        </a>
      </div>
    </section>
  );
};

const STEPS = [
  { t: "Tell us what's dirty", d: "Use the form, call or text. Send a photo if you have one. You'll hear back with a free quote, usually within the hour." },
  { t: "Pick a day", d: "We confirm the time and show up when we said we would." },
  { t: "We clean it", d: "One of us checks the work before we leave. If something isn't right, we make it right." },
];

export const Founders = () => (
  <section className="tone-paper band" id="about-us">
    <div className="container grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-20 items-center">
      <Photo name="founders" alt="Oscar and Jacob, owners of OJ Exterior Care" ratio={3 / 4} sizes="(min-width: 1024px) 540px, 92vw" className="rounded-xl w-full aspect-[4/5] object-cover object-top" />
      <div>
        <h2 className="h-lg max-w-[13ch]">You hire us, you get us</h2>
        <p className="lede mt-5 max-w-[48ch]">We're Oscar and Jacob, two guys from Kenosha who started OJ in 2025. We answer the phone, and one of us signs off on every job.</p>
        <ol className="mt-8 border-t-2 border-fg">
          {STEPS.map((s) => (
            <li key={s.t} className="border-b rule py-5">
              <h3 className="h-sm">{s.t}</h3>
              <p className="txt mt-1">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6">
          <a href="/about" className="a">
            More about us
          </a>
        </p>
      </div>
    </div>
  </section>
);

const cityHref = (town: string) => CITY_PAGES.find((c) => c.town === town)?.href;

export const ServiceArea = () => (
  <section id="areas" className="tone-dark band">
    <div className="container">
      <h2 className="h-lg max-w-[20ch]">From Milwaukee to the North Shore</h2>
      <p className="lede mt-4 max-w-[50ch]">We're based in Kenosha and drive to you. Don't see your town? Ask anyway.</p>
      <ul className="mt-8 flex flex-wrap gap-3">
        {CITY_PAGES.map((c) => (
          <li key={c.href}>
            <a href={c.href} className="btn btn-line !min-h-[48px] !text-[1.2rem]">
              {c.town}
            </a>
          </li>
        ))}
      </ul>
      <dl className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6">
        {AREAS.map((a) => (
          <div key={a.name} className="border-t rule pt-4">
            <dt className="h-sm">{a.name}</dt>
            <dd className="txt !text-base mt-1">
              {a.towns.map((t, i) => {
                const href = cityHref(t);
                return (
                  <span key={t}>
                    {i > 0 && ", "}
                    {href ? <a href={href} className="text-fg underline underline-offset-4 decoration-ember">{t}</a> : t}
                  </span>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
