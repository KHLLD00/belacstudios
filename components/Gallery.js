"use client";
import { useEffect, useState } from "react";
import { photos } from "@/lib/studio";

const FIRST = 9;

export default function Gallery() {
  const [all, setAll] = useState(false);
  const [current, setCurrent] = useState(null);
  const shown = all ? photos : photos.slice(0, FIRST);

  useEffect(() => {
    if (current === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setCurrent(null);
      if (e.key === "ArrowRight") setCurrent((i) => (i + 1) % shown.length);
      if (e.key === "ArrowLeft") setCurrent((i) => (i - 1 + shown.length) % shown.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [current, shown.length]);

  const p = current === null ? null : shown[current];

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-5">
        {shown.map((ph, i) => (
          <button
            key={ph.src}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Open photo ${i + 1} of ${shown.length}`}
            className="photo mb-3 block w-full break-inside-avoid md:mb-5"
          >
            <img src={`/img/${ph.src}.webp`} alt={ph.alt} width={ph.w} height={ph.h} loading="lazy" className="h-auto w-full" />
          </button>
        ))}
      </div>

      {!all && (
        <div className="mt-12 flex justify-center">
          <button type="button" className="btn btn-line" onClick={() => setAll(true)}>
            Show all {photos.length} photos
          </button>
        </div>
      )}

      {p && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4">
          <img
            src={`/img/${p.src}.webp`}
            alt={p.alt}
            width={p.w}
            height={p.h}
            className="max-h-[88vh] w-auto max-w-full object-contain"
          />
          <button type="button" onClick={() => setCurrent(null)} aria-label="Close viewer" className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center text-2xl text-paper">
            ✕
          </button>
          <button
            type="button"
            onClick={() => setCurrent((current - 1 + shown.length) % shown.length)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-3xl text-paper md:left-6"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setCurrent((current + 1) % shown.length)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-3xl text-paper md:right-6"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
