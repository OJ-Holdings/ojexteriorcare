import CommercialQuoteForm from "@/components/quote/CommercialQuoteForm";
import QuoteForm from "@/components/quote/QuoteForm";
import { PHONE_DISPLAY, SMS, TEL } from "@/config/business";
import { SPRING_LOCKIN_EVENT, winterFaqs } from "@/config/season";
import { useSeasonPhase } from "@/hooks/use-season-phase";
import { Ticks } from "./Bits";

/** Tells the form to pick spring, during the few weeks when windows are still an option */
const springPlease = () => window.dispatchEvent(new Event(SPRING_LOCKIN_EVENT));

/** The quote form. The ids "contact" and "commercial-contact" are old links that are still out there. */
const Quote = ({ business = false, preset, title }: { business?: boolean; preset?: string[]; title?: string }) => {
  const phase = useSeasonPhase();
  const deal = winterFaqs(phase)[1];
  return (
    <section className="quote" id="quote" aria-labelledby="quote-h">
      <div className="wrap quote-grid">
        <div className="quote-words">
          <span id={business ? "commercial-contact" : "contact"} />
          <h2 id="quote-h">{title ?? (business ? "Get a price for your building" : "Get your price")}</h2>
          <p className="quote-call">
            <a href={TEL}>{PHONE_DISPLAY}</a>
            <span>
              Call, or <a href={SMS}>text us a photo</a>.
            </span>
          </p>
          <Ticks
            items={
              business
                ? ["Written quote by email", "We never charge more than we quote", "$1M general liability, and you can be named on our certificate"]
                : ["We answer usually within the hour", "We never charge more than we quote", "If you’re not happy, we come back and fix it free"]
            }
          />
          {deal && !business && (
            <p className="quote-deal">
              {deal.a}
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
        </div>
        <div>
          <noscript>
            <p className="qf-hint">
              This form needs JavaScript. Call or text <a href={TEL}>{PHONE_DISPLAY}</a> instead.
            </p>
          </noscript>
          {business ? <CommercialQuoteForm /> : <QuoteForm preset={preset} />}
          <p className="quote-other">
            {business ? (
              <>
                For your own house, <a href="/#quote">use the home form</a>.
              </>
            ) : (
              <>
                Shop, office or building? <a href="/commercial#quote">Use the business form</a>.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Quote;
