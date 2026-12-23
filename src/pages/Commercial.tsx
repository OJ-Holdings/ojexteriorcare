import { Check } from "lucide-react";
import CommercialContactForm from "@/components/CommercialContactForm";
import Clip from "@/components/site/Clip";
import Cta from "@/components/site/Cta";
import Faqs from "@/components/site/Faqs";
import Page from "@/components/site/Page";
import Photo from "@/components/site/Photo";
import { Rating } from "@/components/site/Stars";
import { COMMERCIAL_FAQS } from "@/content/services";
import { CLIPS, pair } from "@/content/work";

const services = [
  { t: "Window cleaning", d: "Storefront and office glass, inside and out. Once, monthly or quarterly." },
  { t: "Entryways and awnings", d: "The spot every customer walks through. We need an outdoor spigot on site." },
  { t: "Sidewalks and walkways", d: "Dirt, algae and stains off the approach, done around your open hours." },
];
const facts = [
  "$1M general liability. Certificate of insurance on request.",
  "Early morning, evening or closed hours. You pick.",
  "Monthly or quarterly service with no long-term contract.",
  "You deal with the owners, not a call center.",
];
const office = pair("office-window");

const Commercial = () => (
  <Page quoteHref="#commercial-contact">
    <section className="tone-dark pt-28 md:pt-40 pb-14 md:pb-24">
      <div className="container grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-9 lg:gap-16 items-center">
        <div>
          <h1 className="h-lg !text-[clamp(2.7rem,1.7rem+4vw,5.2rem)] !leading-[0.92]">Commercial window and storefront cleaning</h1>
          <p className="lede mt-5 max-w-[48ch]">For shops, offices and small buildings in southeast Wisconsin and northern Illinois. We work around your hours, so your customers only see the result.</p>
          <Cta href="#commercial-contact" label="Get a commercial quote" className="mt-7" />
          <div className="mt-3">
            <Rating />
          </div>
        </div>
        <figure>
          <Photo name="office-half-clean" alt="Cleaning an office window: the left side is clear, the right side still has a hazy film" ratio={4 / 3} priority sizes="(min-width: 1024px) 560px, 62vw" className="w-full rounded-xl aspect-[4/3] object-cover" />
          <figcaption className="small mt-3">Halfway through an office window in Union Grove. Left side done, right side not yet.</figcaption>
        </figure>
      </div>
    </section>

    <section className="tone-paper band">
      <div className="container">
        <h2 className="h-lg max-w-[16ch]">What we do for businesses</h2>
        <div className="mt-9 grid md:grid-cols-3 gap-x-10 gap-y-2">
          {services.map((s) => (
            <div key={s.t} className="border-t-2 border-fg pt-5 pb-7">
              <h3 className="h-md">{s.t}</h3>
              <p className="txt mt-3">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="tone-white band">
      <div className="container">
        <h2 className="h-lg max-w-[18ch]">Office glass in Union Grove</h2>
        <p className="lede mt-4 max-w-[52ch]">Before, after, and one of us partway through.</p>
        <div className="mt-8 md:mt-11 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {(["before", "after"] as const).map((w) => (
            <div key={w} className="relative rounded-xl overflow-hidden aspect-[4/5]">
              <Photo name={`office-window-${w}`} alt={`${w === "before" ? "Before" : "After"}: ${office[w]}`} ratio={4 / 5} sizes="(min-width: 768px) 400px, 46vw" className="w-full h-full object-cover" />
              <span className={`tag tag-${w} absolute left-3 top-3`}>{w === "before" ? "Before" : "After"}</span>
            </div>
          ))}
          <Clip clip={CLIPS["office-glass"]} className="col-span-2 md:col-span-1" />
        </div>
      </div>
    </section>

    <section className="tone-dark band">
      <div className="container grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-20 items-center">
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          <figure>
            <Photo name="storefront-pole" alt="One of us washing tall storefront windows with a pole" ratio={4 / 5} sizes="(min-width: 1024px) 280px, 46vw" className="w-full rounded-xl aspect-[4/5] object-cover" />
            <figcaption className="small mt-2.5">Storefront, Kenosha</figcaption>
          </figure>
          <div>
            <Clip clip={CLIPS["window-high"]} />
            <p className="small mt-2.5">Second story, from the ground</p>
          </div>
        </div>
        <div>
          <h2 className="h-lg">How high we go</h2>
          <p className="lede mt-5 max-w-[50ch]">We reach second-story glass from the ground with a pole, so there's no lift parked in front of your door. House washing we do up to three stories.</p>
          <p className="lede mt-4 max-w-[50ch]">We're not a high-rise company. If your building is taller, put the height in the form and we'll say straight out whether it's a job for us.</p>
        </div>
      </div>
    </section>

    <section className="tone-paper band">
      <div className="container grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <Photo name="office-building" alt="Two-story office building in Union Grove with long rows of windows" ratio={4 / 3} sizes="(min-width: 1024px) 600px, 62vw" className="w-full rounded-xl aspect-[4/3] object-cover" />
        <div>
          <h2 className="h-lg">Easy to deal with</h2>
          <ul className="mt-6 border-t-2 border-fg">
            {facts.map((f) => (
              <li key={f} className="border-b rule py-4 flex gap-3 text-[1.1rem]">
                <Check className="w-6 h-6 shrink-0 text-[hsl(95_52%_32%)]" strokeWidth={3} aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <p className="txt mt-6">Tell us about the property, we'll look at it or talk it through, and you'll get a price for that building, not a rate card.</p>
        </div>
      </div>
    </section>

    <Faqs items={COMMERCIAL_FAQS} tone="tone-white" title="Before you ask" />
    <CommercialContactForm />
  </Page>
);

export default Commercial;
