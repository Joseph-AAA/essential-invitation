import type { Couple, Language, Translation } from "@/types";
import { hasPackage } from "./packages";

/** How many languages each package includes (the main one counts). */
function maxLanguages(couple: Couple): number {
  if (hasPackage(couple, "signature")) return 4;
  if (hasPackage(couple, "classic")) return 2;
  return 1;
}

/** The couple's translations their package includes. */
function includedTranslations(couple: Couple): Translation[] {
  return (couple.translations ?? []).filter((tr) => tr.language !== couple.language).slice(0, maxLanguages(couple) - 1);
}

/** The languages a guest can choose: the main one first. */
export function languagesOf(couple: Couple): Language[] {
  return [couple.language, ...includedTranslations(couple).map((tr) => tr.language)];
}

/**
 * The couple's details in the chosen language: that translation's wording
 * where the couple gave it, the main language's everywhere else.
 */
export function inLanguage(couple: Couple, lang: Language): Couple {
  const s = includedTranslations(couple).find((tr) => tr.language === lang);
  if (!s) return couple;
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
