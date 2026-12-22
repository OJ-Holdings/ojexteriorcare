import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ClipInfo } from "@/content/work";
import { allowsVideo, clipUrl } from "./media";

/** Silent clip. The still shows first; the video downloads only when it's on screen, and stops when it isn't. */
const Clip = ({ clip, className = "", priority = false }: { clip: ClipInfo; className?: string; priority?: boolean }) => {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false); // the visitor pressed pause

  const play = () => {
    setSrc(clipUrl(clip.slug, "mp4"));
    requestAnimationFrame(() => video.current?.play().catch(() => {}));
  };

  useEffect(() => {
    const el = video.current;
    if (!el || typeof IntersectionObserver === "undefined" || !allowsVideo()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) el.pause();
        else if (!stopped.current) play();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`relative overflow-hidden rounded-xl bg-carbon-3 aspect-[4/5] ${className}`}>
      <picture>
        <source type="image/avif" srcSet={clipUrl(clip.slug, "avif")} />
        <img src={clipUrl(clip.slug, "webp")} alt={clip.alt} width={480} height={600} loading={priority ? "eager" : "lazy"} decoding="async" className="absolute inset-0 w-full h-full object-cover" />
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
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${src ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={() => {
          stopped.current = playing;
          if (playing) video.current?.pause();
          else play();
        }}
        aria-label={`${playing ? "Pause" : "Play"} clip: ${clip.title}`}
        className="absolute right-2.5 bottom-2.5 w-11 h-11 rounded-full bg-carbon/75 text-white grid place-items-center hover:bg-carbon transition-colors"
      >
        {playing ? <Pause className="w-5 h-5" fill="currentColor" strokeWidth={0} /> : <Play className="w-5 h-5 ml-0.5" fill="currentColor" strokeWidth={0} />}
      </button>
    </div>
  );
};

export default Clip;
