import { MessageSquare, Phone, Star } from "lucide-react";
import { SMS, TEL } from "@/config/business";
import { GOOGLE_REVIEWS_URL, REVIEW_COUNT } from "@/content/reviews";

/** Price, call, text. The phone bar takes over once these scroll away. */
const Acts = ({ label = "Get my price", href = "#quote" }: { label?: string; href?: string }) => (
  <div className="acts" data-acts>
    <a className="btn btn-go" href={href}>
      {label}
    </a>
    <a className="btn btn-plain" href={TEL}>
      <Phone size={18} aria-hidden /> Call
    </a>
    <a className="btn btn-plain" href={SMS}>
      <MessageSquare size={18} aria-hidden /> Text
    </a>
  </div>
);

export const Stars = () => (
  <a className="stars" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">
    <span aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
    <b>5.0 from {REVIEW_COUNT} Google reviews</b>
  </a>
);

export default Acts;
