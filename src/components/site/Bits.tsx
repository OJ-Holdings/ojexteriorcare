import { Check } from "lucide-react";
import { PHONE_DISPLAY, TEL } from "@/config/business";
import { GOOGLE_REVIEWS_URL, REVIEW_COUNT, REVIEWS } from "@/content/reviews";
import type { Faq } from "@/content/services";

// Small pieces every page shares

export const Stars = () => (
  <svg className="stars" viewBox="0 0 120 22" width="109" height="20" aria-hidden>
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} transform={`translate(${i * 24.5} 0)`} d="M11 0l3.2 7 7.6.9-5.6 5.2 1.5 7.5L11 16.9l-6.7 3.7 1.5-7.5L.2 7.9 7.8 7z" fill="currentColor" />
    ))}
  </svg>
);

export const Rating = () => (
  <a className="rating" href={GOOGLE_REVIEWS_URL}>
    <Stars />
    <span>5.0 from {REVIEW_COUNT} Google reviews</span>
  </a>
);

/** The two ways to start: the form, or a call */
export const Acts = () => (
  <div className="acts">
    <a className="btn btn-go" href="#quote">
      Get a free quote
    </a>
    <a className="btn btn-line" href={TEL}>
      {PHONE_DISPLAY}
    </a>
  </div>
);

export const Ticks = ({ items }: { items: string[] }) => (
  <ul className="ticks">
    {items.map((t) => (
      <li key={t}>
        <Check size={20} strokeWidth={3.5} aria-hidden />
        {t}
      </li>
    ))}
  </ul>
);

/** The answers are in the HTML even while they're closed */
export const Faqs = ({ items }: { items: Faq[] }) => (
  <div className="faqs">
    {items.map((f) => (
      <details key={f.q}>
        <summary>
          <h3>{f.q}</h3>
        </summary>
        <p>{f.a}</p>
      </details>
    ))}
  </div>
);

export const Said = ({ name, big }: { name: string; big?: boolean }) => {
  const r = REVIEWS.find((x) => x.name === name)!;
  return (
    <figure className={big ? "said said-big" : "said"}>
      <blockquote>{r.text}</blockquote>
      <figcaption>{r.name}, on Google</figcaption>
    </figure>
  );
};
