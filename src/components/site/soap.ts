// Soapy water, drawn in code onto the real window photo. Everything is placed in the photo's own
// coordinates (0 to 100 both ways) from a fixed seed, so the pattern is the same every time and at every size.

type Point = [number, number];

/** The four panes of glass in casement-row. A corner on the photo's edge runs past it, so the soap doesn't fade there. */
const PANES: Point[][] = [
  [[-3, -3], [13, -3], [22, 0], [37, 5.4], [36.8, 103], [-3, 103]],
  [[45.8, 10], [62.3, 15.6], [59.8, 103], [45.2, 103]],
  [[65.8, 17.5], [71.6, 19.4], [67.2, 96], [62.6, 100], [61.8, 100]],
  [[74.3, 20.8], [77.8, 22], [73.8, 82], [69.6, 86]],
];

const inside = (pane: Point[], x: number, y: number) => {
  let hit = false;
  for (let i = 0, j = pane.length - 1; i < pane.length; j = i++) {
    const [xi, yi] = pane[i];
    const [xj, yj] = pane[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
export const onGlass = (x: number, y: number) => PANES.some((p) => inside(p, x, y));

/** Where the photo sits in the box, in CSS pixels. The photo is square and can hang over the edges. */
export type Spot = { x: number; y: number; side: number };

const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const sheet = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
};

/** Fills the canvas with soap, only on the glass. */
export function paintSoap(out: CanvasRenderingContext2D, spot: Spot, dpr: number) {
  const { width: W, height: H } = out.canvas;
  const [soap, g] = sheet(W, H);
  const k = (spot.side * dpr) / 100;
  g.setTransform(k, 0, 0, k, spot.x * dpr, spot.y * dpr);
  const r = random(20261121);
  const milk = (a: number) => `rgba(233,239,241,${a})`;

  g.fillStyle = "rgba(214,223,226,.72)";
  g.fillRect(-5, -5, 115, 115);

  // Thick and thin patches
  for (let i = 0; i < 110; i++) {
    const x = r() * 84;
    const y = r() * 104;
    const size = 5 + r() * 15;
    const thin = r() < 0.45;
    const blob = g.createRadialGradient(x, y, 0, x, y, size);
    const a = 0.06 + r() * 0.13;
    blob.addColorStop(0, thin ? `rgba(0,0,0,${a})` : milk(a * 1.5));
    blob.addColorStop(1, thin ? "rgba(0,0,0,0)" : milk(0));
    g.globalCompositeOperation = thin ? "destination-out" : "source-over";
    g.fillStyle = blob;
    g.fillRect(x - size, y - size, size * 2, size * 2);
  }

  // Water and suds running down
  g.lineCap = "round";
  for (let i = 0; i < 170; i++) {
    const x = r() * 82;
    const y = -8 + r() * 78;
    const len = 12 + r() * 62;
    const wide = 0.12 + r() ** 3 * 1.7;
    const thin = r() < 0.5;
    const a = thin ? 0.1 + r() * 0.24 : 0.14 + r() * 0.3;
    const run = g.createLinearGradient(0, y, 0, y + len);
    const c = (v: number) => (thin ? `rgba(0,0,0,${v})` : milk(v));
    run.addColorStop(0, c(0));
    run.addColorStop(0.25, c(a));
    run.addColorStop(0.85, c(a * 0.8));
    run.addColorStop(1, c(thin ? 0 : a));
    g.globalCompositeOperation = thin ? "destination-out" : "source-over";
    g.strokeStyle = run;
    g.lineWidth = wide;
    g.beginPath();
    g.moveTo(x, y);
    let at = x;
    for (let s = 1; s <= 5; s++) {
      const next = at + (r() - 0.5) * 0.9;
      g.quadraticCurveTo(at, y + (len * (s - 0.5)) / 5, next, y + (len * s) / 5);
      at = next;
    }
    g.stroke();
  }

  // Bubbles: loose ones everywhere, and crowded where suds gather
  g.globalCompositeOperation = "source-over";
  const crowds = Array.from({ length: 46 }, () => ({ x: r() * 80, y: 100 * r() ** 0.7, w: 2 + r() * 7, h: 1.5 + r() * 5 }));
  for (let i = 0; i < 7600; i++) {
    const crowd = i % 3 ? crowds[Math.floor(r() * crowds.length)] : null;
    const x = crowd ? crowd.x + (r() + r() + r() - 1.5) * crowd.w : r() * 82;
    const y = crowd ? crowd.y + (r() + r() + r() - 1.5) * crowd.h : r() * 102;
    const size = 0.09 + 0.86 * r() ** (crowd ? 4.8 : 7.5);
    if (!onGlass(x, y)) continue;
    g.beginPath();
    g.arc(x, y, size, 0, 7);
    g.fillStyle = milk(0.12 + r() * 0.2);
    g.fill();
    g.lineWidth = Math.max(0.045, size * 0.1);
    g.strokeStyle = `rgba(255,255,255,${0.22 + r() * 0.4})`;
    g.stroke();
    if (size < 0.28) continue;
    g.beginPath();
    g.arc(x, y, size * 0.82, 0.3, 2.2);
    g.strokeStyle = "rgba(84,104,112,.22)";
    g.stroke();
    g.beginPath();
    g.arc(x - size * 0.36, y - size * 0.4, size * 0.17, 0, 7);
    g.fillStyle = "rgba(255,255,255,.75)";
    g.fill();
  }

  // Keep it on the glass. The mask is drawn small and scaled up, which softens its edges a hair.
  const small = 2.5;
  const [mask, m] = sheet(Math.ceil(W / small), Math.ceil(H / small));
  m.setTransform(k / small, 0, 0, k / small, (spot.x * dpr) / small, (spot.y * dpr) / small);
  for (const pane of PANES) {
    m.beginPath();
    pane.forEach(([x, y]) => m.lineTo(x, y));
    m.closePath();
    m.fill();
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "destination-in";
  g.imageSmoothingQuality = "high";
  g.drawImage(mask, 0, 0, W, H);

  out.save();
  out.setTransform(1, 0, 0, 1, 0, 0);
  out.globalCompositeOperation = "copy";
  out.drawImage(soap, 0, 0);
  out.restore();
}
