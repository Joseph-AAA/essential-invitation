"use client";

import { createContext, Fragment, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { graphemes } from "./TextFx";

/**
 * Premium: words and pictures that animate in as they scroll into view. Everything here does nothing
 * (the content shows as usual) unless <MotionOn.Provider value> is true, so Signature is unchanged.
 *
 *   <Blink>      letters flicker on like small lights
 *   <Particles>  the words are formed by particles flying in
 *   <Anim kind>  one of the entrances in KINDS (styles: .an-* in globals.css)
 *
 * Easy changes: PARTICLES (how many), FLY (seconds), COLOUR (of the particles while they fly).
 */
export const MotionOn = createContext(false);

export type AnimKind = "wipe" | "zoom" | "left" | "right" | "flip" | "focus" | "drop" | "swing" | "rise";
const PARTICLES = 2000;
const FLY = 1.15;
const COLOUR = "#ffcf7a";

/** Turns true once `part` of the element has scrolled into view (clear of the bar at the bottom of samples). */
export function useSeen<T extends HTMLElement>(active: boolean, part = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { rootMargin: `0px 0px -${Math.round(Math.min(160, window.innerHeight * 0.18))}px 0px`, threshold: part },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active, part]);
  return [ref, seen] as const;
}

/** One entrance for a block (`go`: start when this turns true, instead of on scroll). The outer box stays still, so the moving part never confuses the scroll check. */
export function Anim({ kind, go, delay = 0, className = "", children }: { kind: AnimKind; go?: boolean; delay?: number; className?: string; children: ReactNode }) {
  const on = useContext(MotionOn);
  // Cards and photos wait until a good part of them shows, or the guest would miss the movement.
  const [ref, seen] = useSeen<HTMLDivElement>(on && go === undefined, 0.4);
  if (!on) return className ? <div className={className}>{children}</div> : <>{children}</>;
  return (
    <div ref={ref} className={className}>
      <div className={`an an-${kind} ${go ?? seen ? "is-in" : ""}`} style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </div>
  );
}

/** Letters that flicker on in a scattered order. `go`: start when this turns true, instead of on scroll. Burmese goes word by word, so its joined letters stay whole. */
export function Blink({ children, go, delay = 0, span = 0.9 }: { children: string; go?: boolean; delay?: number; span?: number }) {
  const on = useContext(MotionOn);
  const [ref, seen] = useSeen<HTMLSpanElement>(on && go === undefined);
  if (!on) return <>{children}</>;
  const whole = /[\u1000-\u109f]/.test(children);
  let n = 0;
  const spark = () => ({ animationDelay: `${(delay + ((n++ * 0.618) % 1) * span).toFixed(2)}s` });
  return (
    <span ref={ref} className={`blink ${go ?? seen ? "is-in" : ""}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            {whole ? (
              <span className="blink-on" style={spark()}>{word}</span>
            ) : (
              <span className="whitespace-nowrap">
                {graphemes(word).map((ch, k) => (
                  <span key={k} className="blink-on" style={spark()}>{ch}</span>
                ))}
              </span>
            )}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

/** Words formed by particles: they are drawn on a canvas over the text, which then takes their place. */
export function Particles({ children, go, delay = 0, className = "" }: { children: ReactNode; go?: boolean; delay?: number; className?: string }) {
  const on = useContext(MotionOn);
  const [ref, scrolled] = useSeen<HTMLDivElement>(on && go === undefined);
  const seen = on && (go ?? scrolled);
  const [formed, setFormed] = useState(false);
  useEffect(() => {
    const box = ref.current;
    if (!seen || !box) return;
    let stop = () => {};
    const id = window.setTimeout(() => {
      stop = fly(box, () => setFormed(true));
    }, delay * 1000);
    return () => {
      window.clearTimeout(id);
      stop();
    };
  }, [seen, delay, ref]);
  if (!on) return className ? <div className={className}>{children}</div> : <>{children}</>;
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className={`px-words ${formed ? "is-in" : ""}`}>{children}</div>
    </div>
  );
}

/** Draws every word inside `box` where the page shows it. */
function drawWords(ctx: CanvasRenderingContext2D, box: HTMLElement, x0: number, y0: number) {
  const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (walk.nextNode()) {
    const node = walk.currentNode as Text;
    const cs = getComputedStyle(node.parentElement!);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    ctx.fillStyle = cs.color;
    if ("letterSpacing" in ctx) ctx.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    const put = (from: number, to: number) => {
      range.setStart(node, from);
      range.setEnd(node, to);
      const r = range.getClientRects()[0];
      if (!r) return;
      const text = node.data.slice(from, to);
      const up = ctx.measureText(text).fontBoundingBoxAscent ?? r.height * 0.78;
      ctx.fillText(cs.textTransform === "uppercase" ? text.toUpperCase() : text, r.left - x0, r.top - y0 + up);
    };
    for (const m of node.data.matchAll(/\S+/g)) {
      const end = m.index + m[0].length;
      range.setStart(node, m.index);
      range.setEnd(node, end);
      if (range.getClientRects().length < 2) {
        put(m.index, end);
        continue;
      }
      // A long word without spaces (Burmese, Chinese) that runs over lines: one piece per line.
      let from = m.index;
      let at = m.index;
      let top: number | undefined;
      for (const g of graphemes(m[0])) {
        range.setStart(node, at);
        range.setEnd(node, at + g.length);
        const y = range.getClientRects()[0]?.top;
        if (top !== undefined && y !== undefined && Math.abs(y - top) > 4) {
          put(from, at);
          from = at;
        }
        top = y ?? top;
        at += g.length;
      }
      put(from, end);
    }
  }
}

/** Runs the particles over `box`; `formed` is called when the real words should appear. Returns a way to stop. */
function fly(box: HTMLElement, formed: () => void) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    formed();
    return () => {};
  }
  const r = box.getBoundingClientRect();
  const wide = document.documentElement.clientWidth;
  // Room for the particles around the words, but never wider than the screen.
  const left = Math.max(0, Math.min(70, r.left));
  const right = Math.max(0, Math.min(70, wide - r.right));
  const W = r.width + left + right;
  const H = r.height + 110;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = `position:absolute;left:${-left}px;top:-55px;width:${W}px;height:${H}px;max-width:none;pointer-events:none;z-index:5;transition:opacity .45s`;
  ctx.scale(dpr, dpr);
  drawWords(ctx, box, r.left - left, r.top - 55);

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const alpha = (x: number, y: number) => data[(y * canvas.width + x) * 4 + 3];
  let inked = 0;
  for (let y = 0; y < canvas.height; y += 2) for (let x = 0; x < canvas.width; x += 2) if (alpha(x, y) > 110) inked++;
  const step = Math.max(2, Math.round(2 * Math.sqrt(inked / PARTICLES)));
  const dots: { x: number; y: number; fx: number; fy: number; wait: number; colour: string }[] = [];
  for (let y = 0; y < canvas.height; y += step)
    for (let x = 0; x < canvas.width; x += step) {
      if (alpha(x, y) <= 110) continue;
      const i = (y * canvas.width + x) * 4;
      const px = x / dpr;
      const angle = Math.random() * Math.PI * 2;
      const far = 25 + Math.random() * 95;
      dots.push({ x: px, y: y / dpr, fx: Math.cos(angle) * far, fy: Math.sin(angle) * far * 0.6 + 18, wait: (px / W) * 0.45 + Math.random() * 0.3, colour: `rgb(${data[i]} ${data[i + 1]} ${data[i + 2]})` });
    }
  dots.sort((a, b) => (a.colour < b.colour ? -1 : 1));
  box.appendChild(canvas);

  const size = Math.max(1.1, step / dpr);
  const t0 = performance.now();
  let frame = 0;
  let shown = false;
  const draw = (now: number) => {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    for (const d of dots) {
      const p = Math.min(1, Math.max(0, (t - d.wait) / FLY));
      if (!p) continue;
      const off = (1 - p) ** 3;
      ctx.globalAlpha = Math.min(1, p * 2.5);
      ctx.fillStyle = p < 0.72 ? COLOUR : d.colour;
      ctx.fillRect(d.x + d.fx * off, d.y + d.fy * off, size, size);
    }
    if (!shown && t > FLY + 0.5) {
      shown = true;
      formed();
      canvas.style.opacity = "0";
    }
    if (t < FLY + 1.05) frame = requestAnimationFrame(draw);
    else canvas.remove();
  };
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };
}
