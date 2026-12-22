# Essential Invitation — RM 229 one-page invitations

One website for every Essential couple. Each couple is one small details file; each
gets their own address, such as `essential-lisu.crownandsealstudio.com`.

```
src/
├── couples/          one file per couple, listed in couples/index.ts
├── designs/          the layouts (woven-border/ …), listed in designs/index.ts
├── themes/           the colour sets (lisu.ts …), listed in themes/index.ts
├── i18n/labels.ts    the page's words in English and Burmese
└── app/[couple]/     the page and its WhatsApp link picture
public/couples/<slug>/  each couple's music (and later photos)
```

## Add a couple

1. Copy `src/couples/essential-lisu.ts` to `src/couples/<their-slug>.ts`
   (for example `david-mary.ts`, slug `"david-mary"`).
2. Fill in their details. Remove `sample: true`. Set `rsvp.whatsapp` to the couple's own number.
   Pick `design`, `theme` and `language` (`"en"` or `"my"`).
3. Put their music in `public/couples/<slug>/` and set `music.src`, or delete `music`.
4. Import the file in `src/couples/index.ts` and add it to the `couples` list.
5. Check it: `npm run dev`, then open `http://localhost:3000/<slug>`.
6. Push. In Vercel, add `<slug>.crownandsealstudio.com` to this project's domains.

When their time online ends (3 months for Essential), remove them from the list, delete
their file and their `public/couples/<slug>/` folder, and remove the domain in Vercel.

## Add a colour set or a design

- Colours: copy `src/themes/lisu.ts`, change the colours, add the name to `ThemeId` in
  `src/types.ts` and to `themes` in `src/themes/index.ts`.
- Design: make a folder in `src/designs/`, add the name to `DesignId` in `src/types.ts` and
  to `designs` in `src/designs/index.ts`. Designs use only the theme's colour roles
  (`bg-paper`, `text-accent`, `var(--t-stripe-1)` …), so every design works with every theme.

## Notes

- Samples (`sample: true`) show the "Like this design?" bar, and their RSVP button explains
  what it does instead of opening WhatsApp. Real couples' pages are hidden from search engines.
- `public/couples/essential-lisu/music.wav` is the placeholder tune from the S&N project.
- The Burmese words in `src/i18n/labels.ts` that are not from the S&N invitation still
  need checking by a Burmese speaker.
