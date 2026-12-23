import { GOOGLE_REVIEWS_URL, REVIEW_COUNT } from "@/content/reviews";

export const StarRow = ({ className = "w-4 h-4" }: { className?: string }) => (
  <span className="inline-flex gap-0.5 text-ember" aria-hidden>
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M10 1.6l2.5 5.3 5.8.8-4.2 4 1 5.7L10 14.6l-5.1 2.8 1-5.7-4.2-4 5.8-.8z" />
      </svg>
    ))}
  </span>
);

export const Rating = () => (
  <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 min-h-[44px] font-semibold text-fg hover:underline underline-offset-4">
    <StarRow className="w-[18px] h-[18px]" />
    <span>5.0 from {REVIEW_COUNT} Google reviews</span>
  </a>
);
