// Every file in src/assets/photos and src/assets/clips, by name. Photos are "<name>-<width>.avif" plus one "-800.webp" fallback. After photos also have a "-168.webp" square.
const photoFiles = import.meta.glob<string>("../../assets/photos/*", { eager: true, query: "?url", import: "default" });
const clipFiles = import.meta.glob<string>("../../assets/clips/*", { eager: true, query: "?url", import: "default" });

const pick = (files: Record<string, string>, dir: string, file: string) => {
  const url = files[`../../assets/${dir}/${file}`];
  if (!url) throw new Error(`Missing file: src/assets/${dir}/${file}`);
  return url;
};

export const photoUrl = (name: string, file: string) => pick(photoFiles, "photos", `${name}-${file}`);
/** Small square for lists */
export const photoThumb = (name: string) => photoUrl(name, "168.webp");
export const photoSet = (name: string) => [480, 800, 1280].map((w) => `${photoUrl(name, `${w}.avif`)} ${w}w`).join(", ");
export const clipUrl = (name: string, ext: "mp4" | "avif" | "webp") => pick(clipFiles, "clips", `${name}.${ext}`);

/** Video is an extra: skip it for reduced motion, data saver and slow connections. */
export function allowsVideo() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !(c?.saveData || /2g|3g/.test(c?.effectiveType ?? ""));
}
