import { useRef, useState, type CSSProperties } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Pair } from "@/content/work";
import Photo from "./Photo";

const clamp = (n: number) => Math.min(100, Math.max(0, n));
/** "1:09 PM" with the small AM or PM */
export const Time = ({ at }: { at: string }) => {
  const [clock, half] = at.split(" ");
  return (
    <b>
      {clock}
      <small>{half}</small>
    </b>
  );
};

type SashProps = { pair: Pair; sizes?: string; priority?: boolean; /** width / height of the glass, when it shouldn’t follow the photo */ shape?: number; focus?: string };

/**
 * One before and after as a window you slide up. The two camera times are the buttons on the sill.
 * If the camera moved between the photos they can't share a frame, so they get a pane each.
 */
const Sash = ({ pair: p, sizes = "(min-width: 1024px) 620px, 66vw", priority, shape = p.ratio, focus = "50% 50%" }: SashProps) => {
  const [rail, setRail] = useState(p.rest ?? 52); // how far down the rail sits, in %
  const glass = useRef<HTMLDivElement>(null);
  const holding = useRef(false);
  const times = p.when ?? p.days;

  if (p.sideBySide) {
    return (
      <div className="sash-window">
        <div className="win twin">
          {(["before", "after"] as const).map((w) => (
            <div key={w} className="pane">
              <Photo name={`${p.slug}-${w}`} alt={`${w === "before" ? "Before" : "After"}: ${p[w]}`} ratio={p.ratio} sizes="(min-width: 1024px) 310px, 45vw" priority={priority} />
              <span className="tag tag-top">{w === "before" ? "Before" : "After"}</span>
            </div>
          ))}
        </div>
        <div className="sill deep times">
          {(["from", "to"] as const).map((k) => (
            <p key={k}>
              {k === "from" ? "Before" : "After"} {p.when && <Time at={p.when[k]} />}
            </p>
          ))}
        </div>
      </div>
    );
  }

  const follow = (e: React.PointerEvent) => {
    if (!holding.current) return;
    const r = glass.current!.getBoundingClientRect();
    setRail(clamp(((e.clientY - r.top) / r.height) * 100));
  };
  const drop = () => {
    holding.current = false;
  };

  return (
    <div className="sash-window">
      <div className="win">
        <div className="pane sash" ref={glass} style={{ "--rail": rail, "--focus": focus, "--shape": shape } as CSSProperties}>
          <div className="fill">
            <Photo name={`${p.slug}-before`} alt={`Before: ${p.before}`} ratio={p.ratio} sizes={sizes} priority={priority} />
          </div>
          <div className="fill sash-after">
            <Photo name={`${p.slug}-after`} alt={`After: ${p.after}`} ratio={p.ratio} sizes={sizes} priority={priority} />
          </div>
          <span className="tag tag-top" style={{ opacity: rail > 16 ? 1 : 0 }}>
            {p.beforeLabel ?? "Before"}
          </span>
          <span className="tag tag-bottom" style={{ opacity: rail < 84 ? 1 : 0 }}>
            After
          </span>
          <input type="range" className="sr-only sash-range" min={0} max={100} step={5} value={Math.round(100 - rail)} aria-label={`Slide the window up: ${p.title}`} aria-valuetext={`${Math.round(100 - rail)}% clean`} onChange={(e) => setRail(100 - Number(e.target.value))} />
          <div className="rail-move" aria-hidden>
            <div className="rail">
              <span
                className="pull"
                onPointerDown={(e) => {
                  holding.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={follow}
                onPointerUp={drop}
                onPointerCancel={drop}
              >
                <span>
                  <ChevronUp size={15} strokeWidth={3} />
                  <ChevronDown size={15} strokeWidth={3} />
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
      {times ? (
        <div className="sill deep times">
          <button type="button" aria-pressed={rail > 95} onClick={() => setRail(100)}>
            {p.beforeLabel ? "Soaking" : "Before"} {p.when ? <Time at={times.from} /> : <b>{times.from}</b>}
          </button>
          <button type="button" aria-pressed={rail < 5} onClick={() => setRail(0)}>
            After {p.when ? <Time at={times.to} /> : <b>{times.to}</b>}
          </button>
        </div>
      ) : (
        <div className="sill" aria-hidden />
      )}
    </div>
  );
};

export default Sash;
