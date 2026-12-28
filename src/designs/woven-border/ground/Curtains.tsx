"use client";

import { useEffect, useRef } from "react";

/**
 * Ivory silk curtains tied back with red bows, on a carved teak rail, moving softly as if by a breeze.
 * Fills its parent (which must be positioned). Drawn on a canvas in thin strips; each strip slides a
 * little left and right, so a slow wave runs down the cloth. The rail and the bows stay in place.
 * It rests when it is off screen, and stands still for people who ask for less motion.
 *
 * Easy changes: BREEZE. The picture is public/ground/curtain.webp (scripts/cut-ground-pictures.py).
 */
const BREEZE = {
  /** How far the cloth moves, in picture pixels: between the rail and the bow, and at the hem. */
  middle: 5,
  hem: 15,
  /** Seconds for one wave, and how many waves fit in the height. */
  seconds: 5.5,
  waves: 1.6,
};

/** Places in the picture (756 × 1344). The rail is only its solid wood; `lift` moves everything up, so the rail touches the menu bar. */
const PIC = { w: 756, h: 1344, half: 378, railTop: 39, railBottom: 97, lift: 15, still: 245, bow: 750 };
const STRIP = 7;

export function Curtains({ className = "", src = "/ground/curtain.webp" }: { className?: string; src?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    let raf = 0;
    let last = 0;
    let visible = false;
    let ready = false;

    const reach = (y: number) => {
      if (y < PIC.still) return 0;
      if (y < PIC.bow) return Math.sin(((y - PIC.still) / (PIC.bow - PIC.still)) * Math.PI) * BREEZE.middle;
      return ((y - PIC.bow) / (PIC.h - PIC.bow)) ** 1.3 * BREEZE.hem;
    };

    const draw = (time: number) => {
      const { width: W, height: H } = canvas;
      const s = H / (PIC.h - PIC.lift);
      // on narrow screens the curtains move outwards, so the middle stays free
      const out = Math.max(0, (PIC.w * s - W) / 2 / s) + (W / s < 900 ? 84 : 0);
      ctx.clearRect(0, 0, W, H);
      for (let y = PIC.railBottom; y < PIC.h; y += STRIP) {
        const h = Math.min(STRIP, PIC.h - y);
        const top = Math.round((y - PIC.lift) * s);
        const bottom = Math.round((y + h - PIC.lift) * s);
        const wave = (time / BREEZE.seconds - (y / PIC.h) * BREEZE.waves) * Math.PI * 2;
        const a = reach(y);
        const left = Math.sin(wave) * a;
        const right = Math.sin(wave + 1.9) * a;
        ctx.drawImage(img, 0, y, PIC.half, h, (left - out) * s, top, PIC.half * s, bottom - top);
        ctx.drawImage(img, PIC.half, y, PIC.half, h, W - (PIC.half - right - out) * s, top, PIC.half * s, bottom - top);
      }
      // the rail, across the whole width
      const over = W * 0.02;
      ctx.drawImage(img, 12, PIC.railTop, PIC.w - 24, PIC.railBottom - PIC.railTop, -over, 0, W + over * 2, (PIC.railBottom - PIC.lift) * s + 1);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 32) return; // about 30 pictures a second is enough for slow cloth
      last = now;
      draw(now / 1000);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!ready) return;
      if (quiet) draw(0);
      else if (visible) raf = requestAnimationFrame(tick);
    };
    const fit = () => {
      const sharp = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * sharp);
      const h = Math.round(canvas.clientHeight * sharp);
      if (w === canvas.width && h === canvas.height) return;
      canvas.width = w;
      canvas.height = h;
      if (ready) draw(last / 1000);
    };

    const sizes = new ResizeObserver(fit);
    const views = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    img.onload = () => {
      ready = true;
      fit();
      draw(0);
      run();
    };
    img.src = src;
    sizes.observe(canvas);
    views.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      sizes.disconnect();
      views.disconnect();
      img.onload = null;
    };
  }, [src]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
