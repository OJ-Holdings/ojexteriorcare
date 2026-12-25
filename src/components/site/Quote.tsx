import { Check } from "lucide-react";
import CommercialQuoteForm from "@/components/quote/CommercialQuoteForm";
import QuoteForm from "@/components/quote/QuoteForm";
import "@/components/quote/quote.css";
import { PHONE_DISPLAY, SMS, TEL } from "@/config/business";
import { SPRING_LOCKIN_EVENT } from "@/config/season";
import { useSeasonPhase } from "@/hooks/use-season-phase";

/** Tells the form to pick spring, during the few weeks when windows are still an option */
const springPlease = () => window.dispatchEvent(new Event(SPRING_LOCKIN_EVENT));

/** The quote form in a window. The ids "contact" and "commercial-contact" are old links that are still out there. */
const Quote = ({ business = false, preset, title }: { business?: boolean; preset?: string[]; title?: string }) => {
  const phase = useSeasonPhase();
  return (
    <section className="part book wrap" id="quote" aria-labelledby="quote-h">
      <div className="book-words">
        <span id={business ? "commercial-contact" : "contact"} />
        <h2 id="quote-h">{title ?? (business ? "Get a price for your building." : "Tell us what's dirty.")}</h2>
        <p className="say">
          Free quote, usually within the hour. Rather talk? <a href={TEL}>Call</a> or <a href={SMS}>text</a> <a href={TEL}>{PHONE_DISPLAY}</a>.
        </p>
        {phase !== "off" && !business && (
          <p className="offer">
            <b>10% off spring</b>
            Book your spring 2027 date by Feb 28. No deposit, and the $150 visit minimum still applies.
            {phase === "lastcall" && (
              <>
                {" "}
                <a href="#quote" onClick={springPlease}>
                  Lock in spring
                </a>
              </>
            )}
          </p>
        )}
        <ul className="tight">
          {(business ? ["Certificate of insurance when you ask", "No long-term contract", "Before you open, or after you close"] : ["We never charge more than we quote", "Insured, $1M general liability", "Oscar or Jacob answers you"]).map((t) => (
            <li key={t}>
              <Check size={18} strokeWidth={3} aria-hidden /> {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="book-window">
        <div className="win">
          <div className="pane">{business ? <CommercialQuoteForm /> : <QuoteForm preset={preset} />}</div>
        </div>
        <div className="sill" aria-hidden />
        <p className="other">{business ? <>For your own house, <a href="/#quote">use the home form</a>.</> : <>Shop, office or building? <a href="/commercial#quote">Use the business form</a>.</>}</p>
      </div>
    </section>
  );
};

export default Quote;
