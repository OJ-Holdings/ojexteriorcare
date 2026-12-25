import { useEffect, useRef, useState, type ReactNode } from "react";
import { CLIPS } from "@/content/work";
import { allowsVideo, clipUrl } from "./media";

/** The surface cleaner moves as you scroll: the page holds still for a moment and lets go when the pass is done. */
const Push = ({ title, children }: { title: string; children: ReactNode }) => {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [pin, setPin] = useState(false);

  useEffect(() => setPin(allowsVideo()), []);

  useEffect(() => {
    const box = section.current;
    const v = video.current;
    if (!pin || !box || !v || typeof IntersectionObserver === "undefined") return;
    const stage = box.firstElementChild as HTMLElement;
    let frame = 0;
    let at = 0;
    let near = false;
    const tick = () => {
      frame = 0;
      if (v.readyState < 2 || !v.duration) return;
      const r = box.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const goal = Math.min(1, Math.max(0, (top - r.top) / (r.height - stage.offsetHeight))) * (v.duration - 0.05);
      at += (goal - at) * 0.28;
      if (Math.abs(goal - at) < 0.02) at = goal;
      if (!v.seeking && Math.abs(v.currentTime - at) > 0.02) v.currentTime = at;
      if (at !== goal || Math.abs(v.currentTime - goal) > 0.05) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (near && !frame) frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near && v.preload === "none") {
          v.preload = "auto";
          v.load();
        }
        wake();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(box);
    v.addEventListener("loadeddata", wake);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      v.removeEventListener("loadeddata", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [pin]);

  const clip = CLIPS["stripe-scrub"];
  return (
    <section className="push" ref={section} data-pin={pin}>
      <div className="push-hold wrap">
        <div>
          <h2>
            {pin && "Scroll. "}
            {title}
          </h2>
          {children}
        </div>
        <div>
          <div className="win">
            <div className="pane">
              <img src={clipUrl(clip.slug, "webp")} alt={clip.alt} width={432} height={576} loading="lazy" decoding="async" className="clip" />
              {pin && <video ref={video} src={clipUrl(clip.slug, "mp4")} className="clip" muted playsInline preload="none" aria-hidden tabIndex={-1} />}
            </div>
          </div>
          <div className="sill" aria-hidden />
        </div>
      </div>
    </section>
  );
};

export default Push;
