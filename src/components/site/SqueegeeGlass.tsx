import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, type PointerEvent, type RefObject } from "react";
import { onGlass, paintSoap, type Spot } from "./soap";

const COLS = 26;
const ROWS = 26;
const ENOUGH = 0.5; // this much of the glass cleaned by hand: we do the rest
const STROKE_MS = 320;
const EDGE_MS = 500;

type Edge = { x0: number; y0: number; x: number; y: number; len: number; dir: number; t: number };
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export type GlassHandle = { wipe: () => void; soap: () => void };
type Props = { photo: RefObject<HTMLDivElement>; clear: boolean; onReady: () => void; onClear: () => void };

/** The soap, the blade and the wiping. The blade erases a canvas, so what shows through is the photo under it. */
const SqueegeeGlass = forwardRef<GlassHandle, Props>(({ photo, clear, onReady, onClear }, ref) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);
  const tool = useRef<HTMLDivElement>(null);
  const size = useRef({ w: 0, h: 0, blade: 0 });
  const glass = useRef(new Set<number>()); // the squares that are glass, not frame
  const wiped = useRef(new Set<number>());
  const edges = useRef<Edge[]>([]);
  const raf = useRef(0);
  const auto = useRef(0);
  const busy = useRef(false);
  const isClear = useRef(false);
  const used = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; on: boolean } | null>(null);

  const put = useCallback((x: number, y: number, dir: number) => {
    const t = tool.current;
    if (!t) return;
    t.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    t.style.setProperty("--len", `${size.current.blade}px`);
    t.style.setProperty("--dir", `${dir}`);
  }, []);

  const done = useCallback(() => {
    busy.current = false;
    drag.current = null;
    isClear.current = true;
    canvas.current?.getContext("2d")?.clearRect(0, 0, size.current.w, size.current.h);
    onClear();
  }, [onClear]);

  const paint = useCallback(() => {
    const c = canvas.current;
    const box = photo.current;
    const img = box?.querySelector("img");
    if (!c || !fx.current || !box || !img || !box.clientWidth) return;
    const w = box.clientWidth;
    const h = box.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // A bigger share on a phone, so it feels right under a thumb
    size.current = { w, h, blade: Math.min(190, Math.max(130, h * (w < 600 ? 0.33 : 0.2))) };
    for (const cv of [c, fx.current]) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const spot: Spot = { x: img.offsetLeft, y: img.offsetTop, side: img.offsetWidth };
    glass.current.clear();
    wiped.current.clear();
    for (let n = 0; n < COLS * ROWS; n++) {
      const x = (((n % COLS) + 0.5) * w) / COLS;
      const y = ((Math.floor(n / COLS) + 0.5) * h) / ROWS;
      if (onGlass(((x - spot.x) / spot.side) * 100, ((y - spot.y) / spot.side) * 100)) glass.current.add(n);
    }
    if (!isClear.current) paintSoap(c.getContext("2d")!, spot, dpr);
    if (!used.current) put(w * (w < 600 ? 0.34 : 0.2), h * 0.36, 1);
  }, [photo, put]);

  useEffect(() => {
    paint();
    onReady();
    let width = photo.current?.clientWidth;
    const ro = new ResizeObserver(() => {
      if (!photo.current || photo.current.clientWidth === width || busy.current) return;
      width = photo.current.clientWidth;
      paint();
    });
    if (photo.current) ro.observe(photo.current);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
      cancelAnimationFrame(auto.current);
    };
  }, [paint, photo, onReady]);

  /** The wet lines a blade leaves, drying */
  const dry = useCallback(() => {
    const g = fx.current?.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, size.current.w, size.current.h);
    const now = performance.now();
    edges.current = edges.current.filter((e) => now - e.t < EDGE_MS);
    g.lineWidth = 2;
    for (const e of edges.current) {
      const a = 1 - (now - e.t) / EDGE_MS;
      g.strokeStyle = `rgba(240,250,255,${0.85 * a * a})`;
      g.beginPath();
      for (const side of [-0.5, 0.5]) {
        g.moveTo(e.x0, e.y0 + e.len * side);
        g.lineTo(e.x, e.y + e.len * side);
      }
      g.stroke();
    }
    raf.current = edges.current.length ? requestAnimationFrame(dry) : 0;
  }, []);

  /** Wipe everything between two blade positions. The blade stays upright, the way you'd pull it sideways. */
  const swipe = useCallback(
    (x0: number, y0: number, x1: number, y1: number, dir: number) => {
      const g = canvas.current?.getContext("2d");
      if (!g) return;
      const { w, h, blade } = size.current;
      const half = blade / 2;
      const nib = 7;
      g.globalCompositeOperation = "destination-out";
      g.beginPath();
      g.moveTo(x0, y0 - half);
      g.lineTo(x1, y1 - half);
      g.lineTo(x1, y1 + half);
      g.lineTo(x0, y0 + half);
      g.closePath();
      g.fill();
      g.fillRect(x1 - nib, y1 - half, nib * 2, blade);
      for (const n of glass.current) {
        const cx = (((n % COLS) + 0.5) * w) / COLS;
        if (cx < Math.min(x0, x1) - nib || cx > Math.max(x0, x1) + nib) continue;
        const k = x1 === x0 ? 1 : Math.min(1, Math.max(0, (cx - x0) / (x1 - x0)));
        if (Math.abs(((Math.floor(n / COLS) + 0.5) * h) / ROWS - (y0 + (y1 - y0) * k)) <= half) wiped.current.add(n);
      }
      used.current = true;
      put(x1, y1, dir);
      if (calm()) return;
      edges.current.push({ x0, y0, x: x1, y: y1, len: blade, dir, t: performance.now() });
      if (!raf.current) raf.current = requestAnimationFrame(dry);
    },
    [dry, put],
  );

  /** Top to bottom, side to side, the way it's really done */
  const wipe = useCallback(() => {
    if (busy.current || isClear.current) return;
    if (calm()) return done();
    busy.current = true;
    const { w, h, blade } = size.current;
    const strokes = Math.ceil(h / (blade * 0.94));
    let n = 0;
    let start = 0;
    let last = -10;
    const tick = (now: number) => {
      start ||= now;
      const k = Math.min(1, (now - start) / STROKE_MS);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const dir = n % 2 ? -1 : 1;
      const x = dir > 0 ? -10 + (w + 20) * e : w + 10 - (w + 20) * e;
      const y = (h * (n + 0.5)) / strokes;
      swipe(last, y, x, y, dir);
      last = x;
      if (k === 1) {
        n++;
        start = 0;
        last = n % 2 ? w + 10 : -10;
      }
      if (n < strokes) auto.current = requestAnimationFrame(tick);
      else done();
    };
    auto.current = requestAnimationFrame(tick);
  }, [done, swipe]);

  useImperativeHandle(
    ref,
    () => ({
      wipe,
      soap: () => {
        isClear.current = false;
        used.current = false;
        paint();
      },
    }),
    [wipe, paint],
  );

  const at = (e: PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const down = (e: PointerEvent) => {
    if (busy.current || isClear.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = at(e);
    // A finger might be about to scroll the page, so wait until it has gone sideways
    drag.current = { id: e.pointerId, ...p, on: e.pointerType === "mouse" };
    if (drag.current.on) swipe(p.x, p.y, p.x, p.y, 1);
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || busy.current) return;
    const p = at(e);
    if (!d.on) {
      const dx = Math.abs(p.x - d.x);
      if (dx < 6 || dx < Math.abs(p.y - d.y)) return;
      d.on = true;
    }
    const dir = p.x === d.x ? Number(tool.current?.style.getPropertyValue("--dir") || 1) : p.x > d.x ? 1 : -1;
    swipe(d.x, d.y, p.x, p.y, dir);
    d.x = p.x;
    d.y = p.y;
    if (wiped.current.size / glass.current.size > ENOUGH) {
      drag.current = null;
      wipe();
    }
  };
  const up = () => {
    drag.current = null;
  };

  return (
    <>
      <canvas ref={canvas} className="sq-soap" data-off={clear} aria-hidden onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      <canvas ref={fx} className="sq-fx" aria-hidden />
      <div className="sq-tools" aria-hidden>
        <div ref={tool} className="sq-tool" data-off={clear}>
          <svg viewBox="-12 -100 150 250">
            <defs>
              <linearGradient id="sq-steel" x1="0" x2="1">
                <stop offset="0" stopColor="#7e858a" />
                <stop offset=".35" stopColor="#f1f4f5" />
                <stop offset=".6" stopColor="#b4bbbf" />
                <stop offset="1" stopColor="#5f666b" />
              </linearGradient>
            </defs>
            <g transform="rotate(-24)">
              <path d="M8 0h26" stroke="#8f969b" strokeWidth="15" />
              <path d="M26 0h26" stroke="#ec6e2c" strokeWidth="21" strokeLinecap="round" />
              <path d="M56 0h66" stroke="#17171a" strokeWidth="27" strokeLinecap="round" />
              <path d="M62 -5h52" stroke="#fff" strokeOpacity=".16" strokeWidth="4" strokeLinecap="round" />
              <path d="M68 9v-18M80 9v-18M92 9v-18M104 9v-18" stroke="#000" strokeOpacity=".55" strokeWidth="2.5" />
            </g>
            <rect x="-10" y="-100" width="7" height="200" rx="1" fill="#0b0b0c" />
            <rect x="-4" y="-97" width="13" height="194" rx="1.5" fill="url(#sq-steel)" />
            <rect x="-5" y="-17" width="18" height="34" rx="3" fill="#ec6e2c" />
          </svg>
        </div>
      </div>
    </>
  );
});
SqueegeeGlass.displayName = "SqueegeeGlass";

export default SqueegeeGlass;
