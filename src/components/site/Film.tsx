import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { CLIPS, type ClipName } from "@/content/work";
import { allowsVideo, clipUrl } from "./media";

type FilmProps = { name: ClipName; /** First thing on screen: load the still right away */ priority?: boolean; /** Milliseconds to sit on the still before rolling */ hold?: number };

/** A silent clip behind glass. The still loads first; the video only downloads where it's welcome, and only plays on screen. */
const Film = ({ name, priority = false, hold = 0 }: FilmProps) => {
  const clip = CLIPS[name];
  const [src, setSrc] = useState<string>(); // set once we know this phone and connection want video
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false); // the visitor pressed pause
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!allowsVideo()) return;
    const wide = clip.wide && window.matchMedia("(min-width: 640px)").matches;
    setSrc(clipUrl(wide ? clip.wide! : clip.slug, "mp4"));
  }, [clip]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src || typeof IntersectionObserver === "undefined") return;
    v.muted = true;
    let wait = 0;
    let first = hold;
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearTimeout(wait);
        if (!e.isIntersecting) return v.pause();
        if (stopped.current) return;
        wait = window.setTimeout(() => !stopped.current && v.play().catch(() => {}), first);
        first = 0;
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => {
      window.clearTimeout(wait);
      io.disconnect();
    };
  }, [src, hold]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <picture>
        {clip.wide && <source media="(min-width: 640px)" type="image/avif" srcSet={clipUrl(clip.wide, "avif")} />}
        <source type="image/avif" srcSet={clipUrl(clip.slug, "avif")} />
        <img className="clip" src={clipUrl(clip.slug, "webp")} alt={clip.alt} loading={priority ? "eager" : "lazy"} decoding="async" {...(priority ? { fetchpriority: "high" } : {})} />
      </picture>
      {src && (
        <>
          <video ref={ref} className="clip" src={src} muted playsInline loop preload="none" aria-hidden tabIndex={-1} style={{ opacity: playing ? 1 : undefined }} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
          <button type="button" className="pause" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} video: ${clip.title}`}>
            <span>{playing ? <Pause aria-hidden size={14} fill="currentColor" /> : <Play aria-hidden size={14} fill="currentColor" />}</span>
          </button>
        </>
      )}
    </>
  );
};

export default Film;
