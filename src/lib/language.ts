import type { Couple, Language } from "@/types";
import { hasPackage } from "./packages";

/** The languages a guest can switch between: the main one, plus the second (Classic and up). */
export function languagesOf(couple: Couple): Language[] {
  const second = hasPackage(couple, "classic") ? couple.secondLanguage?.language : undefined;
  return second && second !== couple.language ? [couple.language, second] : [couple.language];
}

/**
 * The couple's details in the chosen language: the second language's wording
 * where the couple gave it, the main language's everywhere else.
 */
export function inLanguage(couple: Couple, lang: Language): Couple {
  const s = couple.secondLanguage;
  if (!s || lang !== s.language || !languagesOf(couple).includes(lang)) return couple;
  return {
    ...couple,
    language: lang,
    groom: { ...couple.groom, ...s.groom },
    bride: { ...couple.bride, ...s.bride },
    events: couple.events.map((e, i) => ({ ...e, title: s.events?.[i] ?? e.title })),
    venue: { ...couple.venue, ...s.venue },
    invitationText: s.invitationText ?? couple.invitationText,
    verse: s.verse === null ? undefined : (s.verse ?? couple.verse),
    story: couple.story?.map((m, i) => ({ ...m, ...s.story?.[i] })),
    dressCode: couple.dressCode && {
      text: s.dressCode?.text ?? couple.dressCode.text,
      colours: couple.dressCode.colours.map((c, i) => ({ ...c, name: s.dressCode?.colours?.[i] ?? c.name })),
    },
  };
}
