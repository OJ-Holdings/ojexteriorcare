import { GOOGLE_REVIEWS_URL, REVIEWS, REVIEW_COUNT, type ReviewKind } from "@/content/reviews";
import { StarRow } from "./Stars";

/** The full wall on the home page. */
export const ReviewWall = () => (
  <section id="reviews" className="tone-paper band">
    <div className="container">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-9 md:mb-12">
        <h2 className="h-lg max-w-[14ch]">What the neighbors say</h2>
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="a">
          Read all {REVIEW_COUNT} on Google
        </a>
      </div>
      <div role="region" tabIndex={0} aria-label="Google reviews" className="snap-row items-start md:block md:columns-2 lg:columns-3 md:gap-5 md:mx-0 md:px-0 md:overflow-visible">
        {REVIEWS.slice(0, 9).map((r) => (
          <figure key={r.name} className="panel rounded-xl p-6 w-[84vw] max-w-[380px] md:w-auto md:max-w-none md:mb-5 break-inside-avoid">
            <StarRow />
            <blockquote className="mt-3 text-[1.0625rem] leading-[1.55]">{r.text}</blockquote>
            <figcaption className="mt-4 font-semibold">{r.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

/** One or two reviews that fit the page's subject. */
export const ReviewPick = ({ kind, count = 2, tone = "tone-dark" }: { kind: ReviewKind; count?: number; tone?: string }) => {
  const picks = [...REVIEWS.filter((r) => r.kind === kind), ...REVIEWS.filter((r) => r.kind !== kind)].slice(0, count);
  return (
    <section className={`${tone} band`} aria-label="Google reviews">
      <div className="container grid md:grid-cols-2 gap-10 md:gap-16">
        {picks.map((r) => (
          <blockquote key={r.name} data-rv>
            <StarRow className="w-5 h-5" />
            <p className="mt-4 text-[1.2rem] md:text-[1.35rem] leading-[1.45] text-pretty">{r.text}</p>
            <footer className="mt-4 small">{r.name}, Google review</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
};
