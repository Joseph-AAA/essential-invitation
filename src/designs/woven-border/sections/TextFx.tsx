import { Fragment, type ReactNode } from "react";

/**
 * Text that animates in (Classic "Hkakabo Razi": the styles are under `.fx` in src/app/globals.css,
 * and only apply when the invitation's <main> has the `fx` class; elsewhere the text shows as usual).
 * Screen readers get the whole text once; the split pieces are hidden from them.
 */

/** Split into what a reader sees as single characters, so Burmese and other joined scripts stay whole. */
function graphemes(text: string) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Letters that rise into place one after another, starting `start` seconds after the parent gets
 * `fx-go` (the hero, once the envelope opens). Returns how long it runs, for chaining the next part.
 */
export function letters(text: string, start: number, step = 0.055): { node: ReactNode; end: number } {
  const parts = graphemes(text);
  const node = (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="fx-letters">
        {parts.map((ch, i) => (
          <span key={i} style={{ ["--d" as string]: `${(start + i * step).toFixed(3)}s` }}>
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
    </>
  );
  return { node, end: start + parts.length * step };
}

/** A heading whose words rise up one by one when its section scrolls into view (the parent .reveal turns .is-in). */
export function Words({ children }: { children: ReactNode }) {
  if (typeof children !== "string") return <>{children}</>;
  const words = children.split(" ");
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="fx-word">
              <span style={{ ["--d" as string]: `${(0.1 + i * 0.12).toFixed(2)}s` }}>{w}</span>
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
