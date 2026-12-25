import { useState } from "react";
import { INTRO_VIDEO } from "@/config/business";
import Photo from "./Photo";

/** Our photo with a play button. Nothing from YouTube loads until it's tapped. */
const Intro = ({ sizes }: { sizes: string }) => {
  const [on, setOn] = useState(false);
  return (
    <div className="intro">
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${INTRO_VIDEO.id}?autoplay=1&rel=0&playsinline=1`} title="Oscar and Jacob introduce OJ Exterior Care" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <>
          <Photo name="founders" alt="Oscar and Jacob standing on a sidewalk with their arms crossed, looking at each other" ratio={3 / 4} sizes={sizes} />
          <a
            className="intro-play"
            href={INTRO_VIDEO.href}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              setOn(true);
            }}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
              <path d="M5 2.5v19L21 12z" fill="currentColor" />
            </svg>
            Watch our intro
          </a>
        </>
      )}
    </div>
  );
};

export default Intro;
