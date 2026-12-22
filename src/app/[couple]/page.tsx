import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { couples, getCouple } from "@/couples";
import { designs } from "@/designs";
import { themes, themeStyle } from "@/themes";
import { formatDate } from "@/lib/date";
import { coupleUrl } from "@/lib/studio";

/** One page per couple, built ahead of time; any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return couples.map((c) => ({ couple: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ couple: string }> }): Promise<Metadata> {
  const couple = getCouple((await params).couple);
  if (!couple) return {};
  const names = `${couple.groom.name} & ${couple.bride.name}`;
  const title = `${names} · Wedding Invitation`;
  const description = `${formatDate(couple.date, "en").long} · ${couple.venue.name}`;
  return {
    metadataBase: new URL(coupleUrl(couple.slug)),
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: { title, description, url: "/", type: "website" },
    // Real couples' invitations stay out of search results; only the studio's samples may be found.
    robots: couple.sample ? undefined : { index: false, follow: false },
  };
}

export default async function CouplePage({ params }: { params: Promise<{ couple: string }> }) {
  const couple = getCouple((await params).couple);
  if (!couple) notFound();
  const design = designs[couple.design];
  const theme = themes[couple.theme];
  const Design = design.component;
  return (
    <div lang={couple.language} style={themeStyle(theme)}>
      <Design couple={couple} designName={design.name} themeName={theme.name} />
    </div>
  );
}
