import { useCallback, useEffect, useRef, useState, type ComponentType, type RefAttributes, type ComponentProps } from "react";
import { goToQuote, pickServices, usePicks } from "@/lib/quote-picks";
import Photo from "./Photo";
import type { GlassHandle } from "./SqueegeeGlass";

type Glass = typeof import("./SqueegeeGlass").default;

/**
 * A real row of windows from one of our jobs, with soap drawn over the glass to pull off. The page has the
 * clean photo and the buttons from the start; the soap and the blade load when someone gets close.
 */
const Squeegee = () => {
  const photo = useRef<HTMLDivElement>(null);
  const glass = useRef<GlassHandle>(null);
  const [Glass, setGlass] = useState<ComponentType<ComponentProps<Glass> & RefAttributes<GlassHandle>>>();
  const [ready, setReady] = useState(false);
  const [clear, setClear] = useState(false);
  const picks = usePicks();

  useEffect(() => {
    if (!photo.current || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        import("./SqueegeeGlass").then((m) => setGlass(() => m.default)).catch(() => {});
      },
      { rootMargin: "900px" },
    );
    io.observe(photo.current);
    return () => io.disconnect();
  }, []);

  const onReady = useCallback(() => setReady(true), []);
  const onClear = useCallback(() => setClear(true), []);
  const dirty = () => {
    setClear(false);
    glass.current?.soap();
  };
  const price = () => {
    if (!picks.includes("Window Cleaning")) pickServices([...picks, "Window Cleaning"]);
    goToQuote();
  };

  return (
    <div className="sq">
      <h2 id="sq-h">Go ahead, clean it yourself.</h2>
      <div className="sq-box" ref={photo}>
        <Photo name="casement-row" alt="A row of tall windows on a gray house, with trees, a driveway and pink flowers reflected in the clean glass" ratio={1} sizes="(min-width: 900px) 900px, 120vw" />
        {Glass && <Glass ref={glass} photo={photo} clear={clear} onReady={onReady} onClear={onClear} />}
      </div>
      <div className="sq-foot">
        <p aria-live="polite">{clear ? "Done. Want the rest of your windows to look like that?" : "A real window from one of our jobs. We drew the soap on so you can take it off."}</p>
        <div className="sq-acts">
          {clear ? (
            <button type="button" className="btn btn-go" onClick={price}>
              Price my windows
            </button>
          ) : (
            <button type="button" className="btn btn-line" onClick={() => glass.current?.wipe()} disabled={!ready}>
              Wipe it for me
            </button>
          )}
          <button type="button" className="link" onClick={dirty} data-hide={!clear} tabIndex={clear ? 0 : -1} aria-hidden={!clear}>
            Get it dirty again
          </button>
        </div>
      </div>
    </div>
  );
};

export default Squeegee;
