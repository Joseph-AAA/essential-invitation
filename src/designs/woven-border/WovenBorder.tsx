"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Couple } from "@/types";
import { fill, labels, type Labels } from "@/i18n/labels";
import { MotionOn } from "./sections/Motion";
import { formatDate, formatTime, localNum } from "@/lib/date";
import { googleMapsEmbedUrl, googleMapsUrl, wazeUrl, whatsappLink } from "@/lib/links";
import { MusicButton, PinIcon, Reveal, SampleBar, StudioCredit, WhatsAppIcon, useCountdown, useMusic } from "@/components/shared";
import { Cover } from "./Cover";
import { Gate } from "./Gate";
import { GroundHero } from "./ground/GroundHero";
import { GroundCountdown } from "./ground/GroundCountdown";
import { GroundProgramme } from "./ground/GroundProgramme";
import { GalleryPreview, StoryPreview } from "./ground/GroundPreviews";
import { GroundStory } from "./ground/GroundStory";
import { GroundClosing, GroundDress, GroundGallery, GroundRsvp, GroundVenue, GroundVerse } from "./ground/GroundSections";
import { Basket, CrossedCrossbows, LisuCouple, Lute, PompomGarland, SilverDiscRow } from "@/motifs/lisu";
import { guestFrom } from "@/lib/guest";
import { addOnInfo, hasPackage, packageInfo, packageOf } from "@/lib/packages";
import { inLanguage, languagesOf } from "@/lib/language";
import type { Language } from "@/types";
import { DiamondRow, StripeBand, SvgDefs } from "./Ornaments";
import { Gallery } from "./Gallery";
import { RsvpForm } from "./RsvpForm";
import { CoupleScene } from "./scenes/CoupleScene";
import { MenuBar, PAGES, type PageId } from "./sections/MenuBar";
import { StoryPage } from "./sections/StoryPage";
import { DressCode } from "./sections/DressCode";
import { DepthScene, askForTilt } from "./scenes/DepthScene";
import { LanguageButton } from "./sections/LanguageButton";
import { CalendarCard } from "./sections/CalendarCard";
import { Words, letters } from "./sections/TextFx";
import { NightMountain } from "./scenes/NightMountain";
import { BlossomBranch, Petals } from "./scenes/BlossomBackdrop";
import { Blooms, BranchSnow, CornerTrees, MountainBand, PineBranch } from "./scenes/ForestBackdrop";
import { PEAK_SPACE as DRAWN_PEAK_SPACE, PutaoDrawing } from "./scenes/PutaoDrawing";
import { PEAK_SPACE as PAINTED_PEAK_SPACE, PutaoPainting } from "./scenes/PutaoPainting";

/** Classic's moving scenery: "forest" = pines and snow (Hkakabo Razi), "blossom" = blossoms and petals (the drawn couple). */
type Scenery = "forest" | "blossom" | null;

const noChange = () => () => {};

type Phase = "closed" | "opening" | "leaving" | "open";

/**
 * Woven Border — a one-page invitation framed by woven stripe bands and
 * Lisu motifs (crossbows, the little lute, a flower basket, silver vest
 * discs, pompoms). Opens from an envelope sealed with a silver disc.
 */
export function WovenBorder({ couple: base, designName }: { couple: Couple; designName: string }) {
  const languages = languagesOf(base);
  const [lang, setLang] = useState<Language>(base.language);
  // Essential sample: visitors can preview the painted background add-on.
  const [paintedPreview, setPaintedPreview] = useState(false);
  const inLang = inLanguage(base, lang);
  const couple = paintedPreview ? { ...inLang, paintedHero: true } : inLang;
  const t = labels[lang];

  // A guest's language choice is remembered for this invitation.
  const storeKey = `lang:${base.slug}`;
  useEffect(() => {
    const saved = window.localStorage.getItem(storeKey) as Language | null;
    if (saved && saved !== base.language && languages.includes(saved)) setLang(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const chooseLanguage = (next: Language) => {
    setLang(next);
    window.localStorage.setItem(storeKey, next);
  };
  const music = useMusic(couple.music);
  const [phase, setPhase] = useState<Phase>("closed");
  // The Lisu doors instead of the envelope: they open as the guest scrolls, and clouds clear on the invitation.
  const gate = couple.opening === "gate" && hasPackage(couple, "signature");
  // Premium with `guestNames`: the guest's name from their own link (read in the browser; the page itself is the same for everyone).
  const linkGuest = useSyncExternalStore(noChange, () => guestFrom(window.location.search), () => "");
  const guest = couple.guestNames && hasPackage(couple, "premium") ? linkGuest : "";
  const gateTop = useRef<() => number>(() => 0);
  const [entered, setEntered] = useState(false);
  const onInside = useCallback((inside: boolean) => {
    setPhase(inside ? "open" : "closed");
  }, []);
  const onArrive = useCallback(() => setEntered(true), []);

  // Keep the page still behind the cover; then walk the opening through its steps.
  useEffect(() => {
    if (gate) return;
    document.documentElement.style.overflow = phase === "open" ? "" : "hidden";
    if (phase === "opening") {
      const quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const id = window.setTimeout(() => setPhase("leaving"), quick ? 50 : 1900);
      return () => window.clearTimeout(id);
    }
    if (phase === "leaving") {
      const id = window.setTimeout(() => setPhase("open"), 800);
      return () => window.clearTimeout(id);
    }
  }, [phase, gate]);

  // Signature and up: separate pages with a menu bar (#story, #gallery, #rsvp in the address).
  const withPages = hasPackage(couple, "signature");
  const hasGallery = hasPackage(couple, "classic") && !!(couple.gallery?.length || couple.galleryPlaceholders);
  // Classic: moving scenery behind the sections, and text that animates in (.fx).
  const scenery: Scenery = !hasPackage(couple, "classic") || hasPackage(couple, "signature") ? null : couple.paintedHero ? "forest" : "blossom";
  const pages = PAGES.filter((p) => (p === "story" ? !!couple.story?.length : p === "gallery" ? hasGallery : true));
  const [page, setPage] = useState<PageId>("home");
  useEffect(() => {
    if (!withPages) return;
    const fromHash = () => {
      const h = window.location.hash.slice(1) as PageId;
      setPage(PAGES.includes(h) ? h : "home");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [withPages]);
  const goTo = (p: PageId) => {
    window.history.pushState(null, "", p === "home" ? window.location.pathname + window.location.search : `#${p}`);
    setPage(p);
    // With the doors, Gate goes to the top of a new page itself.
    if (!gate) window.scrollTo({ top: 0 });
    else if (p === page) window.scrollTo({ top: gateTop.current() });
  };

  const open = () => {
    music.start();
    if (hasPackage(couple, "signature")) askForTilt();
    window.scrollTo(0, 0);
    setPhase("opening");
  };

  // Both buttons float in the top corners; with the menu bar they sit inside it.
  const inBar = withPages && phase === "open";
  const languageButton = <LanguageButton languages={languages} current={lang} onChange={chooseLanguage} inBar={inBar} />;
  const musicButton = music.enabled && phase === "open" && (
    <MusicButton playing={music.playing} onToggle={music.toggle} t={t} inBar={inBar} className="border border-metal/40 bg-night/70 text-metal hover:bg-night" />
  );

  // Premium: the words and pictures animate in (sections/Motion.tsx).
  const motion = gate && hasPackage(couple, "premium");

  const invitation = (
    <MotionOn.Provider value={motion}>
      <main className={`woven min-h-screen ${couple.sample ? "pb-36" : ""} ${scenery ? "fx" : ""} ${gate && phase !== "open" ? "gate-wait" : ""} ${motion ? "motion" : ""}`}>
        {/* The invitation card: full width on phones, framed by the woven background on wider
            screens (.ww-card in globals.css); the content sits in .ww-col. */}
        <div className="ww-card bg-paper text-ink">
          {withPages && <MenuBar page={page} onChange={goTo} t={t} pages={pages} left={inBar && languageButton} right={inBar && musicButton} />}
          {(!withPages || page === "home") && (
            <>
              {/* .fx: the names appear letter by letter (Classic has it on the whole page) */}
              <div className={gate && !motion ? "fx" : undefined}>
                {gate ? <GroundHero couple={couple} t={t} shown={entered} /> : <Hero couple={couple} t={t} shown={phase === "leaving" || phase === "open"} />}
              </div>
              {couple.verse && (gate ? <GroundVerse verse={couple.verse} /> : <Verse verse={couple.verse} scenery={scenery} />)}
              {gate ? <GroundCountdown couple={couple} t={t} /> : <Countdown couple={couple} t={t} />}
              {gate ? <GroundProgramme couple={couple} t={t} /> : <Programme couple={couple} t={t} scenery={scenery} />}
              {withPages && (gate ? <GroundDress couple={couple} t={t} /> : <DressCode couple={couple} t={t} title={(text) => <SectionTitle>{text}</SectionTitle>} />)}
              {/* Premium: a taste of both pages on Home */}
              {gate && hasPackage(couple, "premium") && !!couple.story?.length && <StoryPreview couple={couple} t={t} onOpen={() => goTo("story")} />}
              {gate && hasPackage(couple, "premium") && !!couple.gallery?.length && <GalleryPreview couple={couple} t={t} onOpen={() => goTo("gallery")} />}
            </>
          )}
          {withPages && page === "story" && (gate ? <GroundStory couple={couple} t={t} /> : <StoryPage couple={couple} t={t} />)}
          {gate && hasGallery && page === "gallery" && <GroundGallery couple={couple} t={t} />}
          {!gate && hasGallery && (!withPages || page === "gallery") && (
            <section className={`${scenery ? "relative isolate overflow-hidden pt-32 sm:pt-28 " : "pt-14 "}px-5 pb-14 sm:px-10`}>
              {scenery === "forest" && <PineBranch side="left" />}
              {scenery === "blossom" && <BlossomBranch side="left" />}
              <Reveal className="ww-col">
                <SectionTitle>{t.galleryHeading}</SectionTitle>
                <div className="mt-8">
                  <Gallery photos={couple.gallery ?? []} placeholders={couple.galleryPlaceholders} t={t} />
                </div>
              </Reveal>
              {scenery === "forest" && <BranchSnow side="left" seed={29} />}
              {scenery === "blossom" && <Petals side="left" seed={29} />}
            </section>
          )}
          {(!withPages || page === "home") && (gate ? <GroundVenue couple={couple} t={t} wazeIcon={<WazeIcon />} /> : <Venue couple={couple} t={t} scenery={scenery} />)}
          {(!withPages || page === "rsvp") && (gate ? <GroundRsvp couple={couple} t={t} guest={guest} /> : <Rsvp couple={couple} t={t} scenery={scenery} />)}
          {gate ? <GroundClosing key={page} couple={couple} t={t} /> : <Closing couple={couple} t={t} />}
        </div>
      </main>
    </MotionOn.Provider>
  );

  return (
    <div lang={lang} className={gate && couple.evening ? "evening" : undefined}>
      <SvgDefs />
      {!inBar && languageButton}
      {!gate && phase !== "open" && <Cover couple={couple} t={t} phase={phase} onOpen={open} />}
      {!inBar && musicButton}

      {gate ? (
        <Gate
          couple={couple}
          t={t}
          onArrive={onArrive}
          onInside={onInside}
          guest={guest}
          page={page}
          locked={page !== "home"}
          top={gateTop}
          evening={couple.evening}
          onStart={() => {
            music.start();
            askForTilt();
          }}
        >
          {invitation}
        </Gate>
      ) : (
        invitation
      )}

      {couple.sample && phase === "open" && (
        <div className={gate ? "gate-in relative z-40" : undefined}>
        <SampleBar
          t={t}
          designName={hasPackage(couple, "classic") && base.paintedHero ? `${designName} (Hkakabo Razi)` : designName}
          pkg={packageInfo[packageOf(couple)]}
          extra={!hasPackage(couple, "classic") && !base.paintedHero && <PaintedSwitch on={paintedPreview} onChange={setPaintedPreview} t={t} />}
          orderExtra={paintedPreview ? `, with the painted background (+RM ${addOnInfo.paintedHero.price})` : undefined}
        />
        </div>
      )}
    </div>
  );
}

/** Sample bar switch: preview the painted background add-on on the Essential sample. */
function PaintedSwitch({ on, onChange, t }: { on: boolean; onChange: (on: boolean) => void; t: Labels }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="inline-flex items-center gap-2.5 text-[13.5px] tracking-[0.02em]">
      <span className={`relative h-6 w-11 rounded-full transition ${on ? "bg-[#22a45a]" : "bg-black/20"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-[left] ${on ? "left-[22px]" : "left-0.5"}`} />
      </span>
      {fill(t.samplePainted, { price: addOnInfo.paintedHero.price })}
    </button>
  );
}

/** Waze's smiling speech bubble, drawn simply. */
function WazeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.2 16.6C3.6 15.2 3 13.4 3 11.5 3 7.4 6.9 4 11.8 4S20.5 7.4 20.5 11.5 16.8 19 12 19c-1 0-2-.1-2.9-.4" />
      <circle cx="7.2" cy="18.6" r="1.6" />
      <circle cx="13.4" cy="19.6" r="1.6" />
      <circle cx="9.3" cy="10" r=".6" fill="currentColor" />
      <circle cx="14.6" cy="10" r=".6" fill="currentColor" />
      <path d="M9 13.3c1.6 1.4 4.3 1.4 5.9 0" />
    </svg>
  );
}

function SectionTitle({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <div className="text-center">
      {icon}
      <h2 className="font-display text-[30px] font-medium leading-tight text-ink">
        <Words>{children}</Words>
      </h2>
      <DiamondRow count={5} className="mt-2.5" />
    </div>
  );
}

function Hero({ couple, t, shown }: { couple: Couple; t: Labels; shown: boolean }) {
  const { groom, bride } = couple;
  const classic = hasPackage(couple, "classic");
  const signature = hasPackage(couple, "signature");
  // Hkakabo Razi behind the names: drawn on Essential, painted with `paintedHero`
  // (the Essential add-on, or Classic's "Hkakabo Razi" design). Otherwise Classic shows the couple, Signature the 3D scene.
  const backdrop = signature ? null : couple.paintedHero ? "painted" : classic ? null : "drawn";
  // Classic (.fx): once the envelope opens (fx-go) the names rise in letter by letter,
  // then the rest of the hero follows in turn. Each part's --d is its start time.
  const groomName = letters(groom.name, 0.45);
  const amp = groomName.end + 0.05;
  const brideName = letters(bride.name, amp + 0.25);
  const after = brideName.end + 0.15;
  const at = (d: number) => ({ ["--d" as string]: `${d.toFixed(2)}s` });
  return (
    <section className={`fx-hero relative ${shown ? "fx-go" : ""}`}>
      <StripeBand />
      <div className="relative">
        {backdrop === "painted" && <PutaoPainting />}
        {backdrop === "drawn" && <PutaoDrawing />}
        <div
          className={`ww-col relative px-6 pb-14 text-center sm:px-12 ${backdrop ? "[text-shadow:0_0_14px_var(--t-paper),0_0_4px_var(--t-paper)]" : "pt-12"}`}
          style={backdrop ? { paddingTop: backdrop === "painted" ? PAINTED_PEAK_SPACE : DRAWN_PEAK_SPACE } : undefined}
        >
          <Reveal>
            <p className={`fx-rise font-display text-[13px] uppercase tracking-[0.36em] ${backdrop ? "font-semibold text-ink" : "text-ink-soft"}`} style={at(0.15)}>
              {t.weddingOf}
            </p>
            {signature ? <DepthScene couple={couple} shown={shown} /> : classic && !backdrop && <CoupleScene couple={couple} shown={shown} />}
            <h1 className="mt-4 font-display font-medium italic leading-[0.95] text-ink">
              <span className="block text-[clamp(52px,15vw,78px)]">{groomName.node}</span>
              <span className="fx-rise my-1 block text-[clamp(34px,9vw,46px)] text-accent" style={at(amp)}>
                &amp;
              </span>
              <span className="block text-[clamp(52px,15vw,78px)]">{brideName.node}</span>
            </h1>
            <div className="fx-rise" style={at(after)}>
              <DiamondRow className="mt-6" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <div className="fx-rise" style={at(after + 0.2)}>
            <p className="font-display text-[17px] italic text-ink-soft">{t.togetherWith}</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-8">
              {[
                { p: groom, rel: t.sonOf },
                { p: bride, rel: t.daughterOf },
              ].map(({ p, rel }) => (
                <div key={p.fullName}>
                  <p className="font-display text-[22px] font-semibold leading-tight">{p.fullName}</p>
                  {p.parents && <p className="mt-1 text-[14px] text-ink-soft">{fill(rel, { parents: p.parents })}</p>}
                </div>
              ))}
            </div>
            </div>
            <p className="fx-rise mx-auto mt-6 max-w-sm font-display text-[18px] leading-snug" style={at(after + 0.5)}>
              {couple.invitationText || t.inviteYou}
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mx-auto mt-9 max-w-md">
            <div className="fx-rise" style={at(after + 0.8)}>
              {classic ? <SilverDiscRow className="mx-auto mb-5 h-6 w-auto" count={5} /> : <CrossedCrossbows className="mx-auto mb-3 h-24 w-auto" />}
              <CalendarCard couple={couple} t={t} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Verse({ verse, scenery }: { verse: NonNullable<Couple["verse"]>; scenery: Scenery }) {
  return (
    <section className={`${scenery === "forest" ? "relative isolate overflow-hidden pb-24 sm:pb-20 " : "pb-14 "}px-8 text-center`}>
      {scenery === "forest" && <MountainBand />}
      <Reveal className="mx-auto max-w-md">
        <SilverDiscRow count={5} className="mx-auto h-6 w-auto" />
        <p className="mt-6 font-display text-[19px] italic leading-relaxed text-ink">“{verse.text}”</p>
        <p className="mt-3 text-[13px] uppercase tracking-[0.2em] text-ink-soft">{verse.reference}</p>
      </Reveal>
    </section>
  );
}

function Countdown({ couple, t }: { couple: Couple; t: Labels }) {
  const parts = useCountdown(couple);
  const units = [
    { key: "days", label: t.days },
    { key: "hours", label: t.hours },
    { key: "minutes", label: t.minutes },
    { key: "seconds", label: t.seconds },
  ] as const;
  return (
    <section aria-labelledby="countdown-heading" className="woven text-metal">
      <StripeBand size="sm" />
      <div className="px-5 py-12 text-center">
        <h2 id="countdown-heading" className="font-display text-[14px] uppercase tracking-[0.32em]">
          {parts?.isComplete ? t.countdownComplete : t.countdownHeading}
        </h2>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-4 gap-2.5" role="timer" aria-live="off">
          {units.map(({ key, label }) => (
            <div key={key} className="rounded-lg border border-metal/25 bg-night-soft/80 py-3">
              <span className="block font-display text-[34px] font-medium leading-none tabular-nums text-paper">{parts ? localNum(String(parts[key]).padStart(2, "0"), couple.language) : "--"}</span>
              <span className="mt-1.5 block text-[11.5px] uppercase tracking-[0.12em] text-metal/85">{label}</span>
            </div>
          ))}
        </div>
        {parts && !parts.isComplete && <p className="sr-only">{fill(t.countdownSummary, { days: parts.days, hours: parts.hours, minutes: parts.minutes })}</p>}
      </div>
      <StripeBand size="sm" />
    </section>
  );
}

/**
 * The wedding day's times. Classic (not Signature, which has its 3D scene) adds the
 * couple with the crossbow: beside the times on tablet and desktop, below them on phones.
 */
function Programme({ couple, t, scenery }: { couple: Couple; t: Labels; scenery: Scenery }) {
  if (!couple.events.length) return null;
  const withCouple = hasPackage(couple, "classic") && !hasPackage(couple, "signature");
  const times = (
    <>
      <SectionTitle icon={<Lute className="mx-auto mb-3 h-24 w-auto -rotate-12" />}>{t.programme}</SectionTitle>
      <ol className="mx-auto mt-8 w-fit max-w-full">
        {couple.events.map((e, i) => (
          <li key={e.title + e.time} className={`flex items-baseline justify-center gap-5 px-3 py-4 ${i ? "border-t border-dashed border-metal-deep/40" : ""}`}>
            <span className="shrink-0 whitespace-nowrap font-display text-[19px] font-semibold text-accent">{formatTime(e.time, couple.language)}</span>
            <span className="font-display text-[20px]">{e.title}</span>
          </li>
        ))}
      </ol>
    </>
  );
  return (
    <section className={`${scenery ? "relative isolate overflow-hidden pt-32 sm:pt-28 " : "pt-14 "}px-6 pb-14 sm:px-12`}>
      {scenery === "forest" && <PineBranch side="right" />}
      {scenery === "blossom" && <BlossomBranch side="right" />}
      {withCouple ? (
        <div className="mx-auto grid items-center justify-center gap-6 md:grid-cols-[auto_auto] md:gap-16 lg:gap-24">
          <Reveal>{times}</Reveal>
          <Reveal delay={0.15}>
            <LisuCouple pose="crossbow" className="mx-auto block h-auto w-[min(56vw,210px)] md:w-[250px]" title={`${couple.groom.name} & ${couple.bride.name}`} />
          </Reveal>
        </div>
      ) : (
        <Reveal>{times}</Reveal>
      )}
      {scenery === "forest" && <BranchSnow side="right" seed={17} />}
      {scenery === "blossom" && <Petals side="right" seed={17} />}
    </section>
  );
}

function Venue({ couple, t, scenery }: { couple: Couple; t: Labels; scenery: Scenery }) {
  const { venue } = couple;
  return (
    <section className={`${scenery === "forest" ? "relative isolate overflow-hidden " : ""}bg-paper-deep/60 px-6 py-14 sm:px-12`}>
      {/* "Hkakabo Razi" on wider screens: the pines stand at the bottom right corner */}
      {scenery === "forest" && <CornerTrees className="-right-6 bottom-0 hidden w-[340px] md:block" />}
      <Reveal className="ww-col">
        <SectionTitle>{t.venueHeading}</SectionTitle>
        <address className="mt-6 text-center font-display text-[18px] not-italic leading-snug">
          <span className="block text-[21px] font-semibold">{venue.name}</span>
          {venue.address.map((l) => (
            <span key={l} className="block text-ink-soft">
              {l}
            </span>
          ))}
        </address>
        {/* the map in a woven-edged frame */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-metal-deep/30 bg-paper shadow-[0_16px_34px_-16px_rgb(0_0_0/0.45)]">
          <StripeBand size="sm" />
          <iframe
            src={googleMapsEmbedUrl(venue, couple.language)}
            title={fill(t.mapTitle, { name: venue.name })}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[260px] w-full border-0"
          />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={googleMapsUrl(venue)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={fill(t.mapsButtonLabel, { name: venue.name })}
            className={`inline-flex items-center gap-2 rounded-full border border-ink/70 px-6 py-3 text-[14.5px] text-ink transition hover:bg-ink hover:text-paper ${scenery === "forest" ? "bg-paper" : ""}`}
          >
            <PinIcon /> {t.mapsButton}
          </a>
          {/* "Hkakabo Razi" on phones: pines stand behind this button, spreading right, their grass on the
              section's bottom edge (56px below: the section's pb-14) */}
          <span className="relative inline-flex">
            {scenery === "forest" && <CornerTrees className="-bottom-14 left-[38%] w-[min(58vw,300px)] md:hidden" />}
            <a
              href={wazeUrl(venue)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fill(t.wazeButtonLabel, { name: venue.name })}
              className={`inline-flex items-center gap-2 rounded-full border border-ink/70 px-6 py-3 text-[14.5px] text-ink transition hover:bg-ink hover:text-paper ${scenery === "forest" ? "bg-paper" : ""}`}
            >
              <WazeIcon /> {t.wazeButton}
            </a>
          </span>
        </div>
      </Reveal>
    </section>
  );
}

function Rsvp({ couple, t, scenery }: { couple: Couple; t: Labels; scenery: Scenery }) {
  const [showNote, setShowNote] = useState(false);
  const date = formatDate(couple.date, couple.language);
  const message = fill(t.rsvpWhatsapp, { couple: `${couple.groom.name} & ${couple.bride.name}`, date: date.long });
  const button = "inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-3.5 text-[15.5px] font-medium text-paper shadow-[0_12px_24px_-12px_var(--t-accent)] transition hover:bg-accent-deep";
  return (
    <section className={`${scenery ? "relative isolate overflow-hidden " : ""}${scenery === "forest" ? "pb-28 sm:pb-24" : "pb-14"} px-6 pt-14 text-center sm:px-12`}>
      {scenery === "forest" && <MountainBand />}
      <Reveal>
        <SectionTitle icon={<Basket className={`mx-auto mb-3 h-24 w-auto ${scenery ? "fb-basket" : ""}`} />}>{t.rsvpHeading}</SectionTitle>
        {hasPackage(couple, "classic") ? (
          <div className="relative mx-auto mt-8 max-w-md">
            {scenery && <Blooms />}
            <RsvpForm slug={couple.slug} t={t} whatsappHref={couple.sample ? undefined : whatsappLink(couple.rsvp.whatsapp, message)} />
          </div>
        ) : (
          <>
            <p className="mx-auto mt-6 max-w-xs font-display text-[18px] leading-snug">{t.rsvpMessage}</p>
            <div className="mt-7">
              {couple.sample ? (
                // The sample has no real couple to message: explain what the button does instead.
                <button type="button" className={button} onClick={() => setShowNote(true)} aria-expanded={showNote}>
                  <WhatsAppIcon /> {t.rsvpButton}
                </button>
              ) : (
                <a href={whatsappLink(couple.rsvp.whatsapp, message)} target="_blank" rel="noopener noreferrer" className={button}>
                  <WhatsAppIcon /> {t.rsvpButton}
                </a>
              )}
            </div>
            {showNote && <p className="mx-auto mt-4 max-w-xs rounded-lg bg-paper-deep px-4 py-3 text-[13.5px] text-ink-soft">{t.sampleRsvpNote}</p>}
          </>
        )}
        {couple.rsvp.deadline && <p className="mt-5 text-[14px] italic text-ink-soft">{fill(t.rsvpBy, { date: formatDate(couple.rsvp.deadline, couple.language).long })}</p>}
      </Reveal>
    </section>
  );
}

function Closing({ couple, t }: { couple: Couple; t: Labels }) {
  return (
    <footer className="woven relative overflow-hidden text-metal">
      {/* Hkakabo Razi at night, with stars and the moon */}
      <NightMountain />
      <StripeBand className="relative" />
      <PompomGarland className="relative mx-auto -mt-px block h-auto w-full max-w-[520px]" />
      <div className="relative px-6 pb-16 pt-6 text-center">
        <p className="font-display text-[18px] italic">{t.closing}</p>
        <p className="mt-2 font-display text-[40px] italic leading-tight text-paper">
          {couple.groom.name} <span className="text-[var(--m-gold,#e3ac2e)]">&amp;</span> {couple.bride.name}
        </p>
        <SilverDiscRow count={5} className="mx-auto mt-5 h-6 w-auto" />
        <StudioCredit t={t} className="mt-8 text-metal/75" />
      </div>
    </footer>
  );
}
