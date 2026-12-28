"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Premium: the couple's short silent film, over their photo in the arch. It fades in once it really
 * plays, so the photo is there while it loads, or if the phone doesn't allow it (battery saver).
 * It rests off screen, and never loads for people who ask for less motion or save data.
 */
export function HeroFilm({ src, focus }: { src: string; focus: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const film = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!film || saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    film.muted = true; // phones only start films by themselves when they are silent
    const views = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) film.play().catch(() => {});
      else film.pause();
    });
    views.observe(film);
    return () => views.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
      style={{ objectPosition: focus }}
    />
  );
}
