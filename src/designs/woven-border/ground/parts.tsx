import { Anim, Blink, Particles } from "../sections/Motion";
import { Words } from "../sections/TextFx";

/**
 * Small pieces shared by the "wedding ground" sections (Signature with the Lisu doors): teak, woven
 * band, silver discs and the red bow, all cut from the doors picture (scripts/cut-ground-pictures.py).
 */

export const TEAK = "url(/ground/teak.webp)";

/** The woven Lisu band, repeated across the whole width. */
export function Band({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`h-[22px] w-full bg-[length:auto_100%] bg-repeat-x shadow-[0_2px_6px_rgb(0_0_0/0.35)] ${className}`} style={{ backgroundImage: "url(/ground/band.webp)" }} />;
}

export function Disc({ className = "" }: { className?: string }) {
  return <img src="/ground/disc.webp" alt="" aria-hidden="true" className={`rounded-full shadow-[0_2px_4px_rgb(0_0_0/0.45)] ${className}`} />;
}

export function Bow({ className = "" }: { className?: string }) {
  return <img src="/ground/bow.webp" alt="" aria-hidden="true" className={`aspect-[250/410] h-auto drop-shadow-[0_6px_6px_rgb(0_0_0/0.35)] ${className}`} />;
}

/** A row of silver discs, larger in the middle. */
export function DiscRow({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-2 ${className}`}>
      {[14, 18, 24, 18, 14].map((size, i) => (
        <span key={i} style={{ width: size, height: size }}>
          <Disc className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}

/** `enter`: how the words come in on Premium (sections/Motion.tsx); elsewhere the title shows as usual. */
export function GroundTitle({ children, className = "", enter }: { children: string; className?: string; enter: "particles" | "blink" | "wipe" }) {
  const title = (
      <h2 className={`font-display text-[32px] font-medium italic leading-tight [[lang=my]_&]:!text-[25px] [[lang=my]_&]:!leading-[1.7] [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic ${className}`}>
        {enter === "blink" ? <Blink>{children}</Blink> : <Words>{children}</Words>}
      </h2>
  );
  return (
    <div className="text-center">
      {enter === "particles" ? <Particles>{title}</Particles> : enter === "wipe" ? <Anim kind="wipe">{title}</Anim> : title}
      <DiscRow className="mt-3" />
    </div>
  );
}
