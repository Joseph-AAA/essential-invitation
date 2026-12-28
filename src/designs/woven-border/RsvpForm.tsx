"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { sendRsvp } from "@/app/[couple]/actions";
import { fill, type Labels } from "@/i18n/labels";
import { MAX_GUESTS, MESSAGE_MAX, validateRsvp, type RsvpErrors, type RsvpValues } from "@/lib/rsvp";

type Status = "idle" | "sending" | "alreadyReplied" | "failed";

const empty: RsvpValues = { name: "", phone: "", attending: "", guests: 1, message: "", website: "" };

const input =
  "w-full rounded-lg border border-metal-deep/50 bg-white/80 px-4 py-3 text-[16px] text-ink placeholder:text-ink-soft/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25 aria-[invalid=true]:border-accent";

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-ink-soft"> ({optional})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13.5px] text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

/** Online RSVP (Classic and up): one reply per household, saved to the couple's guest list. */
/** `guest`: the name from the guest's own link (Premium), already filled in; they can change it. */
export function RsvpForm({ slug, t, whatsappHref, guest = "" }: { slug: string; t: Labels; whatsappHref?: string; guest?: string }) {
  const id = useId();
  const [v, setV] = useState<RsvpValues>({ ...empty, name: guest });
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [done, setDone] = useState<{ name: string; attending: boolean; saved: boolean } | null>(null);

  const set = <K extends keyof RsvpValues>(k: K, value: RsvpValues[K]) => {
    setV((old) => ({ ...old, [k]: value }));
    if (errors[k as keyof RsvpErrors]) setErrors((old) => ({ ...old, [k]: undefined }));
  };
  const err = (k: keyof RsvpErrors) => (errors[k] ? t.formErrors[errors[k]!] : undefined);
  const aria = (k: keyof RsvpErrors) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${id}-${k}-error` : undefined });

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validateRsvp(v);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${id}-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await sendRsvp(slug, v);
      if (res.ok) {
        setDone({ name: v.name.trim() === guest ? guest : v.name.trim().split(/\s+/)[0], attending: v.attending === "yes", saved: res.saved });
        setStatus("idle");
      } else if (res.reason === "invalid") {
        setErrors(res.errors ?? {});
        setStatus("idle");
      } else setStatus(res.reason);
    } catch {
      setStatus("failed");
    }
  }

  if (done) {
    return (
      <div role="status" className="mx-auto max-w-md rounded-2xl border border-metal-deep/30 bg-white/70 px-6 py-8 text-center">
        <p className="font-display text-[30px] italic text-accent">{t.formThanks}</p>
        <p className="mt-3 font-display text-[18px] leading-snug">{fill(done.attending ? t.formThanksYes : t.formThanksNo, { name: done.name })}</p>
        {!done.saved && <p className="mt-4 rounded-lg bg-paper-deep px-4 py-3 text-[13.5px] text-ink-soft">{t.formSampleNote}</p>}
        <button
          type="button"
          onClick={() => {
            setDone(null);
            setV(empty);
          }}
          className="mt-6 text-[14px] text-ink-soft underline underline-offset-4 hover:text-accent"
        >
          {t.formAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-md space-y-5 rounded-2xl border border-metal-deep/30 bg-white/60 px-5 py-7 text-left sm:px-7">
      <p className="text-center text-[14px] italic text-ink-soft">{t.formIntro}</p>

      <Field id={`${id}-name`} label={t.formName} error={err("name")}>
        <input id={`${id}-name`} className={input} autoComplete="name" placeholder={t.formNamePlaceholder} value={v.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
      </Field>

      <Field id={`${id}-phone`} label={t.formPhone} error={err("phone")}>
        <input
          id={`${id}-phone`}
          className={input}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={t.formPhonePlaceholder}
          value={v.phone}
          onChange={(e) => set("phone", e.target.value)}
          {...aria("phone")}
        />
      </Field>

      <fieldset aria-describedby={errors.attending ? `${id}-attending-error` : undefined}>
        <legend className="mb-2 text-[14px] font-medium text-ink">{t.formAttending}</legend>
        <div className="grid gap-2.5">
          {(
            [
              ["yes", t.formYes],
              ["no", t.formNo],
            ] as const
          ).map(([value, label], i) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-[15.5px] transition ${
                v.attending === value ? "border-accent bg-accent/10 text-ink" : "border-metal-deep/40 bg-white/70 hover:border-accent/60"
              }`}
            >
              <input
                id={i === 0 ? `${id}-attending` : undefined}
                type="radio"
                name={`${id}-attending`}
                value={value}
                checked={v.attending === value}
                onChange={() => set("attending", value)}
                className="h-4 w-4 accent-[var(--t-accent)]"
              />
              {label}
            </label>
          ))}
        </div>
        {errors.attending && (
          <p id={`${id}-attending-error`} className="mt-1.5 text-[13.5px] text-accent">
            {err("attending")}
          </p>
        )}
      </fieldset>

      {v.attending === "yes" && (
        <Field id={`${id}-guests`} label={t.formGuests} error={err("guests")}>
          <select id={`${id}-guests`} className={input} value={v.guests} onChange={(e) => set("guests", Number(e.target.value))} {...aria("guests")}>
            {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n === 1 ? t.formGuestsOne : fill(t.formGuestsMany, { count: n })}
              </option>
            ))}
          </select>
        </Field>
      )}

      <Field id={`${id}-message`} label={t.formMessage} optional={t.formOptional} error={err("message")}>
        <textarea
          id={`${id}-message`}
          className={`${input} min-h-[96px] resize-y`}
          maxLength={MESSAGE_MAX}
          placeholder={t.formMessagePlaceholder}
          value={v.message}
          onChange={(e) => set("message", e.target.value)}
          {...aria("message")}
        />
      </Field>

      {/* Hidden from people: bots that fill in every field are ignored. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" value={v.website} onChange={(e) => set("website", e.target.value)} />

      {(status === "alreadyReplied" || status === "failed") && (
        <p role="alert" className="rounded-lg bg-accent/10 px-4 py-3 text-[14px] text-ink">
          {status === "alreadyReplied" ? t.formAlready : t.formFailed}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-accent px-8 py-3.5 text-[15.5px] font-medium text-paper shadow-[0_12px_24px_-12px_var(--t-accent)] transition hover:bg-accent-deep disabled:opacity-70"
      >
        {status === "sending" ? t.formSending : t.formSend}
      </button>

      {whatsappHref && (
        <p className="text-center text-[13.5px] text-ink-soft">
          {t.formOrWhatsapp}{" "}
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">
            {t.rsvpButton}
          </a>
        </p>
      )}
    </form>
  );
}
