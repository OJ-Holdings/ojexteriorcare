import { useRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { pair, type Pair } from "@/content/work";
import Photo from "./Photo";

type Props = {
  slug: string;
  sizes: string;
  /** Extra line under the photo */
  children?: ReactNode;
  className?: string;
  priority?: boolean;
  /** Where the line starts, in % from the left */
  start?: number;
};

const place = (p: Pair) => [p.town, p.when?.day].filter(Boolean).join(", ");

/** What it is, the town, and the two camera times */
const Caption = ({ p, children }: { p: Pair; children?: ReactNode }) => (
  <figcaption>
    <b>{p.title}</b>
    <span>{place(p)}</span>
    {p.when && (
      <span>
        Before at {p.when.from}, after at {p.when.to}
      </span>
    )}
    {p.days && (
      <span>
        Before on {p.days.from}, after on {p.days.to}
      </span>
    )}
    {children && <span>{children}</span>}
  </figcaption>
);

/**
 * Two photos of the same spot. Drag the line with a finger or a mouse, tap where you want it, or use the
 * arrow keys. A finger going up or down still scrolls the page. Pairs where the camera moved sit next to each other.
 */
const BeforeAfter = ({ slug, sizes, children, className = "", priority, start = 50 }: Props) => {
  const p = pair(slug);
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const at = useRef(start);
  const drag = useRef<{ id: number; x: number; y: number; on: boolean; moved: boolean } | null>(null);

  if (p.sideBySide) {
    return (
      <figure className={`ba ba-two ${className}`}>
        <div className="ba-pair">
          <div style={{ aspectRatio: p.ratio }}>
            <Photo name={`${slug}-before`} alt={`Before: ${p.before}`} ratio={p.ratio} sizes={sizes} />
            <span className="ba-tag">Before</span>
          </div>
          <div style={{ aspectRatio: p.ratio }}>
            <Photo name={`${slug}-after`} alt={`After: ${p.after}`} ratio={p.ratio} sizes={sizes} />
            <span className="ba-tag">After</span>
          </div>
        </div>
        <Caption p={p}>{children}</Caption>
      </figure>
    );
  }

  const set = (next: number) => {
    at.current = Math.min(100, Math.max(0, next));
    box.current?.style.setProperty("--at", `${at.current}%`);
    line.current?.setAttribute("aria-valuenow", `${Math.round(at.current)}`);
  };
  const follow = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    // A finger might be about to scroll, so wait until it goes sideways
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, on: e.pointerType === "mouse", moved: false };
    if (drag.current.on) follow(e);
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = Math.abs(e.clientX - d.x);
    const dy = Math.abs(e.clientY - d.y);
    if (dx > 6 || dy > 6) d.moved = true;
    if (!d.on && dx > 6 && dx > dy) d.on = true;
    if (d.on) follow(e);
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (d && !d.on && !d.moved) follow(e); // a tap
    drag.current = null;
  };
  const cancel = () => {
    drag.current = null;
  };
  const keys = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 20 : 5;
    const next: Record<string, number> = { ArrowLeft: at.current - step, ArrowDown: at.current - step, ArrowRight: at.current + step, ArrowUp: at.current + step, Home: 0, End: 100 };
    if (!(e.key in next)) return;
    e.preventDefault();
    set(next[e.key]);
  };

  return (
    <figure className={`ba ${className}`}>
      <div ref={box} className="ba-box" style={{ "--at": `${start}%`, "--ratio": p.ratio } as CSSProperties} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}>
        <Photo name={`${slug}-after`} alt={`After: ${p.after}`} ratio={p.ratio} sizes={sizes} priority={priority} />
        <div className="ba-before">
          <Photo name={`${slug}-before`} alt={`Before: ${p.before}`} ratio={p.ratio} sizes={sizes} />
        </div>
        <span className="ba-tag ba-left">{p.beforeLabel ?? "Before"}</span>
        <span className="ba-tag ba-right">After</span>
        <div ref={line} className="ba-line" role="slider" tabIndex={0} aria-label={`${p.title}: slide between before and after`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={start} onKeyDown={keys}>
          <span aria-hidden>
            <svg viewBox="0 0 28 16" width="28" height="16">
              <path d="M8 1 1 8l7 7M20 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </span>
        </div>
      </div>
      <Caption p={p}>{children}</Caption>
    </figure>
  );
};

export default BeforeAfter;
