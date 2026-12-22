/**
 * Prints a couple's private guest-list link (Classic and up), to send to the couple.
 *   node scripts/guest-link.mjs <slug>
 * Needs GUEST_LIST_SECRET: the same value as in Vercel (read from .env.local here).
 * Same formula as src/lib/server/guestKey.ts.
 */
import { createHmac } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";

const slug = process.argv[2];
if (!slug) throw new Error("usage: node scripts/guest-link.mjs <slug>");

let secret = process.env.GUEST_LIST_SECRET;
if (!secret && existsSync(".env.local")) {
  secret = readFileSync(".env.local", "utf8").match(/^GUEST_LIST_SECRET=(.+)$/m)?.[1]?.trim();
}
if (!secret) throw new Error("GUEST_LIST_SECRET is not set (add it to .env.local, same value as in Vercel)");

const key = createHmac("sha256", secret).update(`guests:${slug}`).digest("base64url").slice(0, 24);
console.log(`https://${slug}.crownandsealstudio.com/guests?key=${key}`);
