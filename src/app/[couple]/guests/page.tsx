import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCouple } from "@/couples";
import { hasPackage } from "@/lib/packages";
import { isGuestKey } from "@/lib/server/guestKey";
import { guestReplies } from "@/lib/server/guests";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guest list",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type Props = { params: Promise<{ couple: string }>; searchParams: Promise<{ key?: string }> };

/** Malaysian numbers for wa.me: 0169456639 → 60169456639. */
function waNumber(phone: string) {
  return phone.startsWith("+") ? phone.slice(1) : `6${phone}`;
}

/**
 * The couple's private guest list (Classic and up): /guests?key=… on their
 * invitation's address. The studio's samples show made-up replies, without a key.
 */
export default async function GuestList({ params, searchParams }: Props) {
  const couple = getCouple((await params).couple);
  const { key } = await searchParams;
  if (!couple || !hasPackage(couple, "classic") || (!couple.sample && !isGuestKey(couple.slug, key))) notFound();

  const replies = await guestReplies(couple);
  const yes = replies?.filter((r) => r.attending) ?? [];
  const people = yes.reduce((n, r) => n + r.guests, 0);
  const no = (replies?.length ?? 0) - yes.length;
  const download = `guests/download${key ? `?key=${encodeURIComponent(key)}` : ""}`;
  const when = (iso: string) => new Date(iso).toLocaleString("en-MY", { timeZone: couple.timeZone, day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

  return (
    <main className="min-h-screen bg-[#f6f4f1] px-4 py-10 text-[#2b2530] sm:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-[12px] uppercase tracking-[0.25em] text-[#8a6a3a]">Guest list{couple.sample ? " · sample" : ""}</p>
        <h1 className="mt-2 font-display text-[2.4rem] leading-tight">
          {couple.groom.name} &amp; {couple.bride.name}
        </h1>
        {couple.sample && <p className="mt-2 text-[14px] text-[#6b6270]">These replies are made up, to show what a couple sees. Your guest list fills in as your guests reply.</p>}

        {replies === null ? (
          <p className="mt-8 rounded-xl bg-white p-6 text-[15px] shadow-sm">The guest list can&apos;t be loaded right now. Please try again in a minute.</p>
        ) : (
          <>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {[
                ["Coming", people, "people"],
                ["Households", yes.length, "said yes"],
                ["Not coming", no, "households"],
              ].map(([label, n, sub]) => (
                <div key={label} className="rounded-xl bg-white p-4 text-center shadow-sm">
                  <dt className="text-[12px] uppercase tracking-[0.15em] text-[#6b6270]">{label}</dt>
                  <dd className="mt-1 font-display text-[2.4rem] leading-none">{n}</dd>
                  <dd className="mt-1 text-[12px] text-[#6b6270]">{sub}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] text-[#6b6270]">
                {replies.length} {replies.length === 1 ? "reply" : "replies"}, newest first
              </p>
              <a href={download} className="rounded-full bg-[#2b2530] px-5 py-2.5 text-[14px] text-white hover:bg-black">
                Download for Excel (CSV)
              </a>
            </div>

            <ul className="mt-4 space-y-3">
              {replies.map((r) => (
                <li key={r.phone + r.at} className="rounded-xl bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-[17px] font-medium">{r.name}</p>
                    <p className={`rounded-full px-3 py-0.5 text-[13px] ${r.attending ? "bg-[#e3f4e8] text-[#1d6b3a]" : "bg-[#f6e3e3] text-[#8a2b2b]"}`}>
                      {r.attending ? `Coming · ${r.guests} ${r.guests === 1 ? "person" : "people"}` : "Can't come"}
                    </p>
                  </div>
                  <p className="mt-1 text-[13.5px] text-[#6b6270]">
                    <a href={`https://wa.me/${waNumber(r.phone)}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {r.phone}
                    </a>{" "}
                    · {when(r.at)}
                  </p>
                  {r.message && <p className="mt-2 border-l-2 border-[#e0d6c8] pl-3 text-[14.5px] italic">{r.message}</p>}
                </li>
              ))}
              {replies.length === 0 && <li className="rounded-xl bg-white p-6 text-center text-[15px] text-[#6b6270] shadow-sm">No replies yet.</li>}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
