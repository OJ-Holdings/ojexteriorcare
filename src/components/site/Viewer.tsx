import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { PRICES } from "@/content/services";
import { pair } from "@/content/work";
import { togglePick, usePicks } from "@/lib/quote-picks";
import Sash from "./Sash";

const VIEWS = [
  { slug: "siding-meter", tab: "Siding", title: "House washing", price: "House washing", service: "House Washing", focus: "50% 50%" },
  { slug: "driveway-moss", tab: "Driveway", title: "Driveways", price: "Driveway", service: "Driveway Cleaning", focus: "50% 50%" },
  { slug: "patio-antioch", tab: "Patio", title: "Patios", price: "Patio", service: "Patio Cleaning", focus: "50% 60%" },
  { slug: "deck-il", tab: "Deck", title: "Decks", price: "Deck", service: "Deck Cleaning", focus: "50% 50%" },
  { slug: "curve", tab: "Walkway", title: "Walkways", price: "Sidewalk and walkway", service: "Sidewalk Cleaning", focus: "50% 60%" },
];

/** One window, five jobs (glass has its own two sections above). Pick what yours looks like and it goes on the quote. */
const Viewer = () => {
  const [n, setN] = useState(0);
  const picks = usePicks();
  const tabs = useRef<HTMLDivElement>(null);
  const view = VIEWS[n];
  const p = pair(view.slug);
  const price = PRICES.find((r) => r.name === view.price)!;
  const has = picks.includes(view.service);

  const keys = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (n + step + VIEWS.length) % VIEWS.length;
    setN(next);
    tabs.current?.querySelectorAll("button")[next].focus();
  };

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Pick what to look at" ref={tabs} onKeyDown={keys}>
        {VIEWS.map((v, i) => (
          <button key={v.slug} id={`tab-${v.slug}`} type="button" role="tab" aria-selected={i === n} aria-controls="view" tabIndex={i === n ? 0 : -1} onClick={() => setN(i)}>
            {v.tab}
          </button>
        ))}
      </div>
      <div className="room" id="view" role="tabpanel" aria-labelledby={`tab-${view.slug}`}>
        <Sash key={p.slug} pair={p} shape={1} focus={view.focus} />
        <div>
          <h3>
            {view.title} <span>{price.price}</span>
          </h3>
          <ul className="room-lines">
            {price.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
            {!price.lines.some((l) => l.includes("minimum")) && <li>$150 minimum per visit</li>}
          </ul>
          <p className="note">
            Photos: {p.town}
            {p.when && `, ${p.when.day}`}
          </p>
          <button type="button" className="btn btn-go" aria-pressed={has} onClick={() => togglePick(view.service)}>
            {has ? (
              <>
                <Check aria-hidden size={20} strokeWidth={3} /> On your list
              </>
            ) : (
              "Mine looks like that"
            )}
          </button>
          {price.href && (
            <a className="more" href={price.href}>
              More about {view.title.toLowerCase()}
            </a>
          )}
        </div>
      </div>
    </>
  );
};

export default Viewer;
