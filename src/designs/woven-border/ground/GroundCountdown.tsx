import type { Couple } from "@/types";
import { fill, type Labels } from "@/i18n/labels";
import { localNum } from "@/lib/date";
import { useCountdown } from "@/components/shared";
import { Anim, Particles } from "../sections/Motion";
import { Band } from "./parts";

/**
 * The countdown as four lit lanterns hanging in the evening, swaying gently (.wg-lantern in
 * globals.css). Easy changes: how low each lantern hangs (DROP, in px).
 */
const DROP = [34, 58, 44, 68];

function LanternArt() {
  return (
    <svg viewBox="0 0 100 170" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <radialGradient id="wg-glass" cx=".5" cy=".62" r=".62">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset=".45" stopColor="#ffcf6b" />
          <stop offset=".85" stopColor="#e98a2c" />
          <stop offset="1" stopColor="#a34a16" />
        </radialGradient>
        <linearGradient id="wg-bronze" x1="0" x2="1">
          <stop offset="0" stopColor="#2c1a12" />
          <stop offset=".3" stopColor="#8a5c38" />
          <stop offset=".5" stopColor="#c79560" />
          <stop offset=".72" stopColor="#6e4526" />
          <stop offset="1" stopColor="#24140d" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="9" r="7" fill="none" stroke="url(#wg-bronze)" strokeWidth="3" />
      <path d="M43 16H57L62 27H38Z" fill="url(#wg-bronze)" />
      <path d="M34 27Q50 21 66 27L82 45H18Z" fill="url(#wg-bronze)" />
      <path d="M16 45H84V51H16Z" fill="url(#wg-bronze)" />
      <path d="M21 51H79Q89 96 78 143H22Q11 96 21 51Z" fill="url(#wg-glass)" />
      <path d="M29 57Q21 96 29 137" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <path d="M21 51Q11 96 22 143M79 51Q89 96 78 143" fill="none" stroke="url(#wg-bronze)" strokeWidth="4" />
      <path d="M17 143H83V150H17Z" fill="url(#wg-bronze)" />
      <path d="M22 150H78L84 162H16Z" fill="url(#wg-bronze)" />
      <path d="M22 146.5H78" stroke="#e9bd85" strokeOpacity=".5" strokeWidth="1" />
    </svg>
  );
}

export function GroundCountdown({ couple, t }: { couple: Couple; t: Labels }) {
  const parts = useCountdown(couple);
  const units = [
    { key: "days", label: t.days },
    { key: "hours", label: t.hours },
    { key: "minutes", label: t.minutes },
    { key: "seconds", label: t.seconds },
  ] as const;
  return (
    <section aria-labelledby="countdown-heading" className="relative isolate overflow-hidden bg-[var(--wg-dusk)] text-[#fff1d8]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-[50%_30%] opacity-55" style={{ backgroundImage: "var(--wg-sky)" }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[image:var(--wg-shade)]" />
      <Band />
      <div className="mx-auto grid max-w-[560px] grid-cols-4 gap-2 px-3 sm:gap-6 sm:px-8" role="timer" aria-live="off">
        {units.map(({ key, label }, i) => (
          <Anim key={key} kind="drop" delay={i * 0.15}>
          <div className="wg-lantern flex flex-col items-center" style={{ animationDelay: `${-i * 1.1}s`, animationDuration: `${3.6 + (i % 3) * 0.5}s` }}>
            <span aria-hidden="true" className="w-[2px] bg-[linear-gradient(to_right,#5d3b22,#b98a56,#4a2d1a)]" style={{ height: DROP[i] }} />
            <div className="relative aspect-[100/170] w-full max-w-[104px]">
              <span aria-hidden="true" className="wg-glow absolute inset-[-35%] rounded-full bg-[radial-gradient(closest-side,rgb(255_178_74/0.55),transparent)]" style={{ animationDelay: `${-i * 0.7}s` }} />
              <LanternArt />
              <span className="absolute inset-x-0 top-[44%] text-center font-display text-[clamp(27px,8.2vw,38px)] font-bold leading-none tabular-nums text-[#4a1608]">
                {parts ? localNum(String(parts[key]).padStart(2, "0"), couple.language) : "--"}
              </span>
            </div>
            <span className="mt-2.5 text-center text-[12px] uppercase tracking-[0.08em]">{label}</span>
          </div>
          </Anim>
        ))}
      </div>
      <Particles>
      <h2 id="countdown-heading" className="px-5 pb-12 pt-8 text-center font-display text-[24px] italic [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic leading-snug">
        {parts?.isComplete ? t.countdownComplete : t.countdownHeading}
      </h2>
      </Particles>
      {parts && !parts.isComplete && <p className="sr-only">{fill(t.countdownSummary, { days: parts.days, hours: parts.hours, minutes: parts.minutes })}</p>}
      <Band />
    </section>
  );
}
