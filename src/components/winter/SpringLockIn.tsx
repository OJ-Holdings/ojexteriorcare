import { Phone, Snowflake } from "lucide-react";
import { SPRING_LOCKIN_EVENT } from "@/config/season";

// Spring 2027 lock-in. Rendered on the homepage during the lastcall and winter phases only.
const facts = ["10% off your quote", "No deposit", "Book by Feb 28"];

const SpringLockIn = () => {
  // Tell the quote form to pick the spring option; the anchor itself scrolls to the form
  const lockIn = () => window.dispatchEvent(new Event(SPRING_LOCKIN_EVENT));

  return (
    <section id="spring" className="bg-ice text-carbon band [--fg:240_8%_9%] [--dim:220_14%_24%] [--line:220_20%_15%/0.25]">
      <div className="container grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-10 lg:gap-20 items-center">
        <div>
          <h2 className="h-lg">Beat the spring rush</h2>
          <p className="lede mt-5 max-w-[50ch]">
            Pressure washing is done for the season. Lock in your spring 2027 date now and get 10% off
            your quote. No deposit, just a real date on our calendar.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a href="#contact" onClick={lockIn} className="btn bg-carbon text-white hover:bg-carbon-3">
              Lock in my spring spot
            </a>
            <a href="tel:+12625153083" className="btn btn-line">
              <Phone className="w-5 h-5" aria-hidden /> Call
            </a>
          </div>
        </div>
        <div>
          <ul className="border-t-2 border-carbon">
            {facts.map((f) => (
              <li key={f} className="border-b rule py-4 h-md flex items-center gap-3">
                <Snowflake aria-hidden className="w-6 h-6 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <p className="small mt-4">
            Applies to spring 2027 service dates booked by Feb 28, 2027. $150 visit minimum still applies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SpringLockIn;
