import { useState } from "react";
import Cta from "@/components/site/Cta";
import { ClipRow } from "@/components/site/HomeSections";
import Page from "@/components/site/Page";
import PairFigure from "@/components/site/PairFigure";
import { ReviewPick } from "@/components/site/Reviews";
import ContactForm from "@/components/ContactForm";
import { KIND_LABEL, PAIRS, type WorkKind } from "@/content/work";

type Filter = "all" | WorkKind;
const KINDS = Object.keys(KIND_LABEL) as WorkKind[];
const count = (f: Filter) => (f === "all" ? PAIRS.length : PAIRS.filter((p) => p.kind === f).length);

const OurWork = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? PAIRS : PAIRS.filter((p) => p.kind === filter);
  return (
    <Page>
      <section className="tone-dark pt-28 md:pt-40 pb-10 md:pb-14">
        <div className="container">
          <h1 className="h-lg !text-[clamp(2.9rem,1.7rem+4.6vw,5.6rem)] !leading-[0.9] max-w-[13ch]">Before and after, on real jobs</h1>
          <p className="lede mt-5 max-w-[52ch]">Our photos, from our jobs in Wisconsin and northern Illinois. Drag any handle to wipe it clean. No filters, no edits.</p>
        </div>
      </section>
      <section className="tone-paper pb-[clamp(4rem,2.8rem+5vw,7.5rem)]">
        <div className="sticky top-[68px] md:top-20 z-30 tone-paper border-b rule">
          <div className="container">
            <div className="snap-row !gap-2 py-3" role="group" aria-label="Filter by service">
              {(["all", ...KINDS] as Filter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={f === filter}
                  onClick={() => setFilter(f)}
                  className={`min-h-[46px] px-4 rounded-lg font-display font-extrabold uppercase text-[1.15rem] leading-none whitespace-nowrap border-2 transition-colors ${f === filter ? "bg-carbon border-carbon text-white" : "border-fg/25 hover:border-fg"}`}
                >
                  {f === "all" ? "All" : KIND_LABEL[f]} <span className="font-semibold opacity-70">{count(f)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="container pt-8 md:pt-12">
          <p className="sr-only" role="status">
            Showing {shown.length} before and afters
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {shown.map((p) => (
              <PairFigure key={p.slug} pair={p} ratio={1} />
            ))}
          </div>
          <Cta className="mt-12" label="Get a quote for mine" />
        </div>
      </section>
      <ClipRow clips={["house-rinse", "driveway-cleaner", "deck-wash", "storefront"]} title="And how it got that way" />
      <ReviewPick kind="concrete" tone="tone-paper" />
      <ContactForm />
    </Page>
  );
};

export default OurWork;
