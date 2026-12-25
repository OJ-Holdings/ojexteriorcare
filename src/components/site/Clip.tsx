import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { CLIPS, type ClipName } from "@/content/work";
import { allowsVideo, clipUrl } from "./media";

/** A silent clip. The still loads first; the video only downloads close to the screen, where the connection is up to it. */
const Clip = ({ name, caption }: { name: ClipName; caption?: string }) => {
  const clip = CLIPS[name];
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // the visitor pressed pause
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!box.current || !allowsVideo() || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "300px" },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [near]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className="clip">
      <div ref={box} className="clip-box">
        <picture>
          <source type="image/avif" srcSet={clipUrl(clip.slug, "avif")} />
          <img src={clipUrl(clip.slug, "webp")} alt={clip.alt} width={720} height={900} loading="lazy" decoding="async" />
        </picture>
        {near && (
          <>
            <video ref={video} src={clipUrl(clip.slug, "mp4")} muted playsInline loop preload="none" aria-hidden tabIndex={-1} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
            <button type="button" className="clip-stop" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} video: ${clip.title}`}>
              {playing ? <Pause aria-hidden size={18} fill="currentColor" /> : <Play aria-hidden size={18} fill="currentColor" />}
            </button>
          </>
        )}
      </div>
      <figcaption>
        <b>{clip.title}</b>
        {clip.town && <span>{clip.town}</span>}
        {caption && <span>{caption}</span>}
      </figcaption>
    </figure>
  );
};

export default Clip;
