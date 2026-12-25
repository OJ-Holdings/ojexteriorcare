import { useCallback, useEffect, useRef, useState } from "react";
import { goToQuote, pickServices, usePicks } from "@/lib/quote-picks";
import Photo from "./Photo";

const BAND = 0.23; // blade length, as a share of the glass height
const COLS = 10;
const ROWS = 20;
const ENOUGH = 0.55; // cleaned this much by hand: we do the rest
const STROKES = 5;
const STROKE_MS = 300;
const EDGE_MS = 500;
const RATIO = 0.7;
const SIZES = "(min-width: 1024px) 460px, 66vw";

type Edge = { x0: number; y0: number; x: number; y: number; len: number; dir: number; t: number };
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Our own before photo sits on a canvas on top of the after photo. Wherever the blade goes the canvas is
 * erased, so what shows through is the same window six minutes later.
 */
const Squeegee = ({ priority }: { priority?: boolean }) => {
  const box = useRef<HTMLDivElement>(null);
  const dirty = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);
  const tool = useRef<HTMLDivElement>(null);
  const size = useRef({ w: 0, h: 0 });
  const cells = useRef(new Set<number>());
  const edges = useRef<Edge[]>([]);
  const raf = useRef(0);
  const auto = useRef(0);
  const busy = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; on: boolean } | null>(null);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const [clear, setClear] = useState(false);
  const isClear = useRef(false);
  const picks = usePicks();

  const done = useCallback(() => {
    busy.current = false;
    drag.current = null;
    const { w, h } = size.current;
    canvas.current?.getContext("2d")?.fillRect(0, 0, w, h);
    isClear.current = true;
    setClear(true);
  }, []);

  const paint = useCallback(() => {
    const c = canvas.current;
    const el = box.current;
    const img = dirty.current?.querySelector("img");
    if (!c || !el || !img?.complete || !img.naturalWidth || !el.clientWidth) return;
    const w = el.clientWidth;
    const h = el.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    size.current = { w, h };
    for (const cv of [c, fx.current!]) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const g = c.getContext("2d")!;
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    g.globalCompositeOperation = "source-over";
    g.drawImage(img, (w - img.naturalWidth * s) / 2, (h - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
    g.globalCompositeOperation = "destination-out";
    if (isClear.current) g.fillRect(0, 0, w, h);
    cells.current.clear();
    setReady(true);
  }, []);

  useEffect(() => {
    const img = dirty.current?.querySelector("img");
    img?.addEventListener("load", paint);
    paint();
    let width = box.current?.clientWidth;
    const ro = new ResizeObserver(() => {
      if (!box.current || box.current.clientWidth === width) return;
      width = box.current.clientWidth;
      paint();
    });
    if (box.current) ro.observe(box.current);
    return () => {
      img?.removeEventListener("load", paint);
      ro.disconnect();
      cancelAnimationFrame(raf.current);
      cancelAnimationFrame(auto.current);
    };
  }, [paint]);

  /** The wet lines a blade leaves, drying */
  const dry = useCallback(() => {
    const g = fx.current?.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, size.current.w, size.current.h);
    const now = performance.now();
    edges.current = edges.current.filter((e) => now - e.t < EDGE_MS);
    g.lineWidth = 2;
    edges.current.forEach((e, i) => {
      const a = 1 - (now - e.t) / EDGE_MS;
      g.strokeStyle = `rgba(240,250,255,${0.9 * a * a})`;
      g.beginPath();
      for (const side of [-0.5, 0.5]) {
        g.moveTo(e.x0, e.y0 + e.len * side);
        g.lineTo(e.x, e.y + e.len * side);
      }
      if (i === edges.current.length - 1) {
        g.moveTo(e.x - e.dir * 8, e.y - e.len / 2);
        g.lineTo(e.x - e.dir * 8, e.y + e.len / 2);
      }
      g.stroke();
    });
    raf.current = edges.current.length ? requestAnimationFrame(dry) : 0;
  }, []);

  const place = useCallback((x: number, y: number, dir: number) => {
    const t = tool.current;
    if (!t) return;
    t.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    t.style.setProperty("--len", `${size.current.h * BAND}px`);
    t.style.setProperty("--dir", `${dir}`);
  }, []);

  /** Wipe everything between two blade positions. The blade stays upright, the way you'd pull it sideways. */
  const swipe = useCallback(
    (x0: number, y0: number, x1: number, y1: number, dir: number) => {
      const g = canvas.current?.getContext("2d");
      if (!g) return;
      const { w, h } = size.current;
      const len = h * BAND;
      const half = len / 2;
      const nib = 7;
      g.beginPath();
      g.moveTo(x0, y0 - half);
      g.lineTo(x1, y1 - half);
      g.lineTo(x1, y1 + half);
      g.lineTo(x0, y0 + half);
      g.closePath();
      g.fill();
      g.fillRect(x1 - nib, y1 - half, nib * 2, len);
      for (let c = 0; c < COLS; c++) {
        const cx = ((c + 0.5) * w) / COLS;
        if (cx < Math.min(x0, x1) - nib || cx > Math.max(x0, x1) + nib) continue;
        const k = x1 === x0 ? 1 : Math.min(1, Math.max(0, (cx - x0) / (x1 - x0)));
        const cy = y0 + (y1 - y0) * k;
        for (let r = 0; r < ROWS; r++) if (Math.abs(((r + 0.5) * h) / ROWS - cy) <= half) cells.current.add(r * COLS + c);
      }
      place(x1, y1, dir);
      if (calm()) return;
      edges.current.push({ x0, y0, x: x1, y: y1, len, dir, t: performance.now() });
      if (!raf.current) raf.current = requestAnimationFrame(dry);
    },
    [dry, place],
  );

  /** Top to bottom, side to side, the way it's really done */
  const wipeAll = useCallback(() => {
    if (busy.current || isClear.current) return;
    setTouched(true);
    if (calm()) return done();
    busy.current = true;
    const { w, h } = size.current;
    let n = 0;
    let start = 0;
    let last = -10;
    const tick = (now: number) => {
      start ||= now;
      const k = Math.min(1, (now - start) / STROKE_MS);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const dir = n % 2 ? -1 : 1;
      const x = dir > 0 ? -10 + (w + 20) * e : w + 10 - (w + 20) * e;
      const y = (h * (n + 0.5)) / STROKES;
      swipe(last, y, x, y, dir);
      last = x;
      if (k === 1) {
        n++;
        start = 0;
        last = n % 2 ? w + 10 : -10;
      }
      if (n < STROKES) auto.current = requestAnimationFrame(tick);
      else done();
    };
    auto.current = requestAnimationFrame(tick);
  }, [done, swipe]);

  const at = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const down = (e: React.PointerEvent) => {
    if (busy.current || clear || !ready || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = at(e);
    // A finger might be about to scroll the page, so wait until it has gone sideways
    drag.current = { id: e.pointerId, ...p, on: e.pointerType === "mouse" };
    if (!drag.current.on) return;
    setTouched(true);
    swipe(p.x, p.y, p.x, p.y, 1);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || busy.current) return;
    const p = at(e);
    if (!d.on) {
      const dx = Math.abs(p.x - d.x);
      if (dx < 6 || dx < Math.abs(p.y - d.y)) return;
      d.on = true;
      setTouched(true);
    }
    const dir = p.x === d.x ? Number(tool.current?.style.getPropertyValue("--dir") || 1) : p.x > d.x ? 1 : -1;
    swipe(d.x, d.y, p.x, p.y, dir);
    d.x = p.x;
    d.y = p.y;
    if (cells.current.size / (COLS * ROWS) > ENOUGH) {
      drag.current = null;
      wipeAll();
    }
  };
  const up = () => {
    drag.current = null;
  };

  const again = () => {
    isClear.current = false;
    setClear(false);
    setTouched(false);
    paint();
  };
  const price = () => {
    if (!picks.includes("Window Cleaning")) pickServices([...picks, "Window Cleaning"]);
    goToQuote();
  };

  // Park the squeegee where a hand would pick it up
  useEffect(() => {
    if (ready && !touched) place(size.current.w * 0.24, size.current.h * 0.34, 1);
  }, [ready, touched, place]);

  return (
    <div className="squeegee">
      <div className="win">
        <div className="pane wipe-pane" ref={box}>
          <div className="fill">
            <Photo name="pane-after" alt={clear ? "The same pane, clear, with chairs inside and trees reflected in it" : ""} ratio={RATIO} sizes={SIZES} priority={priority} />
          </div>
          <div className="fill" ref={dirty} style={{ opacity: clear || ready ? 0 : 1 }}>
            <Photo name="pane-before" alt={clear ? "" : "An office window pane covered in white water spots"} ratio={RATIO} sizes={SIZES} priority={priority} />
          </div>
          <canvas ref={canvas} className="wipe-canvas" aria-hidden onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
          <canvas ref={fx} className="wipe-fx" aria-hidden />
        </div>
        <div className="tool-layer" aria-hidden>
          <div ref={tool} className="tool" data-off={clear || !ready}>
            <svg viewBox="-12 -100 100 250">
              <g transform="rotate(-9)">
                <path d="M4 0 C26 0 36 10 39 34" fill="none" stroke="#141a17" strokeWidth="11" strokeLinecap="round" />
                <path d="M39 36 L47 132" stroke="#141a17" strokeWidth="20" strokeLinecap="round" />
                <path d="M42 68 L46 116" stroke="#fff" strokeOpacity=".22" strokeWidth="4" strokeLinecap="round" />
                <path d="M39 36 L40 48" stroke="#58c322" strokeWidth="21" />
              </g>
              <rect x="-10" y="-100" width="8" height="200" rx="1" fill="#141a17" />
              <rect x="-3" y="-94" width="13" height="188" rx="2.5" fill="#58c322" />
              <rect x="-1" y="-91" width="3" height="182" fill="#fff" fillOpacity=".35" />
              <rect x="-4" y="-14" width="17" height="28" rx="3" fill="#2f7d32" />
            </svg>
          </div>
        </div>
      </div>
      <div className="sill deep wipe-sill">
        <p className="clock" data-done={clear}>
          {clear ? "11:32" : "11:26"}
          <small>AM</small>
        </p>
        {clear ? (
          <button type="button" className="btn btn-go" onClick={price}>
            Price my windows
          </button>
        ) : (
          <button type="button" className="btn btn-plain" onClick={wipeAll} disabled={!ready}>
            Wipe it for me
          </button>
        )}
      </div>
      <p className="wipe-note" aria-live="polite">
        {clear ? (
          <>
            Six minutes later, for real. <button type="button" onClick={again}>Get it dirty again</button>
          </>
        ) : (
          "An office in Union Grove, Nov 21, before we touched it."
        )}
      </p>
    </div>
  );
};

export default Squeegee;
