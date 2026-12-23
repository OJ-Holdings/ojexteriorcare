import { useEffect, useRef, useState } from "react";
import type { Pair } from "@/content/work";
import Photo from "./Photo";

/** Drag, tap or use the arrow keys to wipe between the before and the after. */
const Compare = ({ pair, sizes, priority, ratio }: { pair: Pair; sizes?: string; priority?: boolean; ratio?: number }) => {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [sweep, setSweep] = useState(false);
  const touched = useRef(false);

  // One slow pass the first time it's on screen, so people see that it moves
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        if (!touched.current) setSweep(true);
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const move = (next: number) => {
    touched.current = true;
    setSweep(false);
    setPos(Math.min(100, Math.max(0, next)));
  };
  const fromPointer = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    move(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div
      ref={box}
      className={`compare ${sweep ? "sweep" : ""}`}
      style={{ "--pos": `${pos}%`, aspectRatio: ratio ?? pair.ratio } as React.CSSProperties}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e);
      }}
      onAnimationEnd={() => setSweep(false)}
    >
      <Photo name={`${pair.slug}-after`} alt={`After: ${pair.after}`} ratio={pair.ratio} sizes={sizes} priority={priority} />
      <div className="compare-top">
        <Photo name={`${pair.slug}-before`} alt={`Before: ${pair.before}`} ratio={pair.ratio} sizes={sizes} priority={priority} />
      </div>
      <span className="tag tag-before absolute left-3 top-3 pointer-events-none">{pair.beforeLabel ?? "Before"}</span>
      <span className="tag tag-after absolute right-3 top-3 pointer-events-none">After</span>
      <span className="compare-line" aria-hidden />
      <input type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => move(Number(e.target.value))} aria-label={`${pair.title}: slide between before and after`} />
    </div>
  );
};

export default Compare;
