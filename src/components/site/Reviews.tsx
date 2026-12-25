import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GOOGLE_REVIEWS_URL, REVIEWS, type ReviewKind } from "@/content/reviews";
import { Stars } from "./Acts";

const FIRST: Record<ReviewKind, string[]> = { windows: ["Katherine Smith", "Richard Green"], house: ["Karla Piehl", "Richard Green"], concrete: ["Andrew Capobianco"], any: ["Dave", "Richard Green"] };

/** One review at a time, big and whole. Starts with one about this kind of job. */
const Reviews = ({ kind = "windows" }: { kind?: ReviewKind }) => {
  const [n, setN] = useState(0);
  const first = FIRST[kind].map((name) => REVIEWS.find((r) => r.name === name)!);
  const rest = REVIEWS.filter((r) => !first.includes(r));
  const list = [...first, ...rest.filter((r) => r.kind === kind), ...rest.filter((r) => r.kind !== kind)];
  const go = (by: number) => setN((n + by + list.length) % list.length);
  return (
    <section className="part said wrap" aria-labelledby="said-h">
      <div className="said-head">
        <h2 id="said-h">Our reviews</h2>
        <div className="said-nav">
          <button type="button" className="btn btn-plain" onClick={() => go(-1)} aria-label="Previous review">
            <ChevronLeft aria-hidden />
          </button>
          <button type="button" className="btn btn-plain" onClick={() => go(1)} aria-label="Next review">
            <ChevronRight aria-hidden />
          </button>
        </div>
      </div>
      <Stars />
      <div aria-live="polite">
        {list.map((r, i) => (
          <figure key={r.name} hidden={i !== n}>
            <blockquote data-long={r.text.length > 200}>&ldquo;{r.text}&rdquo;</blockquote>
            <figcaption>
              <b>{r.name}</b>
              <span>
                {n + 1} of {list.length} here. <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">All of them on Google</a>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
