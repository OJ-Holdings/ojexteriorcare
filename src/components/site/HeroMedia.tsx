import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { allowsVideo, clipUrl } from "./media";

/**
 * Silent loop behind the home headline: tall cut for phones, wide cut for bigger screens. The still
 * is what loads with the page. The video waits until everything else is done.
 */
const HeroMedia = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [shown, setShown] = useState(false);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    if (!allowsVideo()) return;
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setSrc(clipUrl(window.matchMedia("(min-width: 768px)").matches ? "hero-wide" : "hero-tall", "mp4")), 900);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el || !src) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause();
      else if (!stopped.current) el.play().catch(() => {});
    });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <>
      <picture>
        <source media="(min-width: 768px)" type="image/avif" srcSet={clipUrl("hero-wide", "avif")} />
        <source media="(min-width: 768px)" srcSet={clipUrl("hero-wide", "webp")} />
        <source type="image/avif" srcSet={clipUrl("hero-tall", "avif")} />
        <img src={clipUrl("hero-tall", "webp")} alt="One of us washing the siding of a home" {...{ fetchpriority: "high" }} className="absolute inset-0 w-full h-full object-cover" />
      </picture>
      <video
        ref={video}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => {
          setShown(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        // One pixel in on each side, so the still stays the largest thing on screen and the browser times the page by it
        className={`absolute inset-y-0 inset-x-px w-[calc(100%-2px)] h-full object-cover transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`}
      />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,hsl(var(--carbon))_4%,hsl(var(--carbon)/.88)_38%,hsl(var(--carbon)/.42)_66%,hsl(var(--carbon)/.6)_100%)] md:bg-[linear-gradient(75deg,hsl(var(--carbon)/.94)_8%,hsl(var(--carbon)/.62)_42%,transparent_72%),linear-gradient(to_bottom,hsl(var(--carbon)/.6),transparent_22%)]" />
      {shown && (
        <button
          type="button"
          aria-label={playing ? "Pause background video" : "Play background video"}
          onClick={() => {
            stopped.current = playing;
            if (playing) video.current?.pause();
            else video.current?.play().catch(() => {});
          }}
          className="absolute z-20 right-4 top-[132px] md:top-auto md:bottom-5 w-11 h-11 rounded-full bg-carbon/60 text-white grid place-items-center hover:bg-carbon"
        >
          {playing ? <Pause className="w-5 h-5" fill="currentColor" strokeWidth={0} /> : <Play className="w-5 h-5 ml-0.5" fill="currentColor" strokeWidth={0} />}
        </button>
      )}
    </>
  );
};

export default HeroMedia;
