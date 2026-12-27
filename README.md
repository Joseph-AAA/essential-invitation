# Essential Invitation — RM 229 one-page invitations

One website for every Essential couple. Each couple is one small details file; each
gets their own address, such as `essential-lisu.crownandsealstudio.com`.

```
src/
├── couples/          one file per couple, listed in couples/index.ts
├── designs/          the layouts (woven-border/ …), listed in designs/index.ts
├── themes/           the colour sets (lisu.ts has 3), listed in themes/index.ts
├── motifs/           reusable cultural drawings (lisu/: crossbow, lute, basket …)
├── i18n/labels.ts    the page's words in English and Burmese
└── app/[couple]/     the page and its WhatsApp link picture
public/couples/<slug>/  each couple's own music (and later photos)
public/music/           the studio's own music, free for any couple
```

## Add a couple

1. Copy `src/couples/essential-lisu.ts` to `src/couples/<their-slug>.ts`
   (for example `david-mary.ts`, slug `"david-mary"`).
2. Fill in their details. Remove `sample: true`. Set `rsvp.whatsapp` to the couple's own number.
   Pick `design`, `theme` and `language` (`"en"` or `"my"`).
   Set `package` to what they bought (`"essential"`, `"classic"`, …; see `src/lib/packages.ts`).
   Classic and up show the drawn couple in the hero; pick their `pose`: `"crossbow"`,
   `"musician"`, `"arm-in-arm"` or `"dance"`.
   Classic and up also get the online RSVP form (replies saved in Supabase, one per phone number)
   and a photo gallery: put their photos in `public/couples/<slug>/gallery/` and list them in `gallery`.
   For their other languages, add one entry per language to `translations` (event titles,
   venue, verse… in that language; see `src/couples/signature-lisu.ts`). Classic includes
   1 more language (a one-tap switch), Signature and up 3 more (a language list); extra
   entries are ignored. Languages built in: English `en`, Burmese `my`, Chinese `zh`,
   Malay `ms` (wording in `src/i18n/labels.ts`; the button is `sections/LanguageButton.tsx`).
3. Music: use a studio tune (`music.src: "/music/gentle-vows.mp3"`), or put the couple's own
   recording or licensed track in `public/couples/<slug>/`, or delete `music`. Never a song
   downloaded from YouTube or elsewhere without a licence.
4. Import the file in `src/couples/index.ts` and add it to the `couples` list.
5. Check it: `npm run dev`, then open `http://localhost:3000/<slug>`.
6. Push. In Vercel, add `<slug>.crownandsealstudio.com` to this project's domains.
   In Cloudflare DNS, add a CNAME `<slug>` → the target Vercel shows, set to "DNS only" (grey cloud).
7. Classic and up: send the couple their private guest-list link, printed by
   `node scripts/guest-link.mjs <slug>`. It shows every reply, totals and an Excel (CSV) download.

## Settings (Vercel → Settings → Environment Variables, and `.env.local` for testing)

See `.env.example`. The RSVP form and guest list need `NEXT_PUBLIC_SUPABASE_URL` and
`SUPABASE_SERVICE_ROLE_KEY` (the studio's Supabase project, same values as the studio site) and
`GUEST_LIST_SECRET` (any long random text; changing it breaks every guest-list link already sent).
Replies go in the existing `rsvps` table with the couple's slug as `wedding_id`; the couple's
`sites` row is made on their first reply. The studio's samples save nothing and show a made-up
guest list at `/guests`.

When their time online ends (3 months for Essential), remove them from the list, delete
their file and their `public/couples/<slug>/` folder, and remove the domain in Vercel.

## Where to change the look

Every part of the invitation is one small file. Change it there and it changes for every couple
using that design (check with `npm run dev`, then push).

| To change… | Open |
|---|---|
| What each package includes | `src/lib/packages.ts` (and `hasPackage(...)` where a part is shown) |
| The order of the sections, the hero, countdown, programme, venue, RSVP, closing | `src/designs/woven-border/WovenBorder.tsx` (one function per section) |
| The envelope cover and opening | `src/designs/woven-border/Cover.tsx` (timings in `globals.css`, `ww-*`) |
| Opening with the Lisu doors and ribbon (`opening: "gate"` in the couple's file, Signature and up) | `src/designs/woven-border/Gate.tsx`: `GATE` (scroll length, speed, when each part happens), `CLOUDS`; pictures in `public/gates/lisu/`, made from `design-sources/lisu-gate-opening.mp4` |
| Everything after the doors (photo hero with silk curtains, lantern countdown, teak board, carpet story, hung gallery, cloths, RSVP card, night ending) | `src/designs/woven-border/ground/`; pictures in `public/ground/`, cut by `scripts/cut-ground-pictures.py`; the hero photo is `heroPhoto` in the couple's file |
| Link preview picture (WhatsApp / Facebook), matched to each design | `src/app/[couple]/opengraph-image.tsx`; its pictures in `og-assets/` (couples from `exports/png/`; after changing the drawn mountain, run `scripts/capture-og-mountain.mjs`) |
| Essential hero: drawn Hkakabo Razi above Putao, falling snow | `src/designs/woven-border/scenes/PutaoDrawing.tsx`: `PEAK_SPACE`, `COLOURS`, `SNOW` at the top |
| Falling snow (cover and mountain scenes) | `src/designs/woven-border/scenes/Snowfall.tsx`: `DEFAULT_SNOW`; the cover's amount is `COVER_SNOW` in `Cover.tsx` |
| Closing: Hkakabo Razi at night with moon and stars | `src/designs/woven-border/scenes/NightMountain.tsx`: `STARS`, `HEIGHT`, `COLOURS` |
| Classic "Hkakabo Razi": snowy peaks behind the verse and RSVP, swaying pine branches with falling snow in "The wedding day" and "Our moments" | `src/designs/woven-border/scenes/ForestBackdrop.tsx`: `BRANCH_WIDTH`, `BRANCH_SNOW` (images `public/scenes/forest-peaks.webp`, `pine-branch*.webp`) |
| Classic couple design: swaying blossom branches with falling petals in "The wedding day" and "Our moments" | `src/designs/woven-border/scenes/BlossomBackdrop.tsx`: `BRANCH_WIDTH`, `PETALS` (branch images drawn by `scripts/draw-blossom-branch.mjs`) |
| Date as a calendar card | `src/designs/woven-border/sections/CalendarCard.tsx` |
| Venue buttons (Google Maps, Waze) | `Venue` in `WovenBorder.tsx`; links in `src/lib/links.ts` |
| Painted Hkakabo Razi hero (`paintedHero: true` in the couple's file: the +RM 50 Essential add-on, or Classic's "Hkakabo Razi" design) | `src/designs/woven-border/scenes/PutaoPainting.tsx`: `IMAGE`, `FOCUS`, `PEAK_SPACE`, `VEIL`, `SNOW` (`on: false` turns snow off); paintings in `public/scenes/` (wide for computers, tall for phones; full-size originals in `design-sources/`); snow and mist animations in `globals.css` (`pz-*`) |
| Classic hero (couple under the arch) | `src/designs/woven-border/scenes/CoupleScene.tsx` |
| Signature 3D-look hero | `src/designs/woven-border/scenes/DepthScene.tsx`: `MOTION` (how far / how smooth) and `DEPTH` (how much each layer moves) at the top; the sky, hills and flowers are small functions below |
| Signature menu bar, Our Story, dress code | `src/designs/woven-border/sections/` (`MenuBar.tsx`: pages and icons; `StoryPage.tsx`; `DressCode.tsx`); the couple's `story` and `dressCode` in their file |
| The woven arch edge | `src/designs/woven-border/scenes/WovenArch.tsx` (`bands`) |
| RSVP form / gallery | `src/designs/woven-border/RsvpForm.tsx`, `Gallery.tsx` |
| Stripes, diamonds, silver seal | `src/designs/woven-border/Ornaments.tsx` |
| Colours | `src/themes/lisu.ts` (each theme's colours; everything reads them) |
| Drawings (couple, crossbow, lute, basket, pompoms, silver) | `src/motifs/lisu/` |
| Words (English / Burmese) | `src/i18n/labels.ts` |
| Fonts | `src/app/layout.tsx` |
| Animations (sway, rise-in, cover) | `src/app/globals.css` |

## Add a colour set or a design

- Colours: add a theme to `src/themes/lisu.ts` (or a new file for another culture) and list
  it in `themes` in `src/themes/index.ts`. Themes with the same `family` appear together in
  the sample's "Try the colours" picker.
- Design: make a folder in `src/designs/` and list it in `designs` in `src/designs/index.ts`. Designs use only the theme's colour roles
  (`bg-paper`, `text-accent`, `var(--t-stripe-1)` …), so every design works with every theme.

## Lisu themes

| Theme id | Name | From |
|---|---|---|
| `lisu-wedding-blue` | Wedding Blue | today's wedding couples: light blue, black velvet vest, silver discs, red trim |
| `lisu-festival` | Festival Stripes | cream hemp robes with rainbow stripes, black turbans |
| `lisu-red` | Red Headdress | red beaded headdress, black jacket, pompoms, bead necklaces |

## Reusing in other projects

`src/motifs/` (drawings) and `src/themes/` (colour sets) depend only on React: copy either
folder into another project. See `src/motifs/README.md`. `npm run dev` and open `/motifs`
to see every drawing in every theme (that page is hidden on the live site).

## Image files

`exports/` holds every Lisu drawing as transparent PNG and SVG in each theme. After changing a
drawing: `npm run dev`, then `npm run export:motifs`.

## Notes

- Samples (`sample: true`) show the "Like this design?" bar with the colour picker, and their RSVP button explains
  what it does instead of opening WhatsApp. Real couples' pages are hidden from search engines.
- `public/music/gentle-vows.mp3` ("Gentle Vows") is the studio's own song: composed and synthesised by
  `scripts/compose-music.py` (no samples or recordings of anyone else), so it is free to use on every
  invitation. To change it or make a new one: edit the chords and melody in that script, then
  `python scripts/compose-music.py out.wav` and `node scripts/encode-mp3.mjs out.wav public/music/<name>.mp3`.
- The Burmese words in `src/i18n/labels.ts` that are not from the S&N invitation still
  need checking by a Burmese speaker.
