"use client";
import { useRef, useState } from "react";

export default function StudioVideo() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    ref.current?.play();
  };

  return (
    <div className="photo relative mx-auto aspect-[9/16] w-full max-w-[22rem] bg-ink">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src="/video/studio-tour.mp4"
        poster="/video/studio-tour-poster.jpg"
        preload="none"
        playsInline
        controls={started}
        aria-label="A walk through Belac Studios"
      />
      {!started && (
        <button type="button" onClick={play} aria-label="Play the studio video" className="absolute inset-0 flex items-center justify-center bg-ink/10 transition hover:bg-ink/25">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-paper text-ink">
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
