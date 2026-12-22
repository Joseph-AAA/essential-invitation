# Motifs — reusable cultural drawings

Plain SVG drawings as React components. They need nothing but React, so this folder can be
copied into any project (a studio page, another invitation, a Royal design).

```tsx
import { Crossbow, Lute, Basket, SilverDiscRow, PompomGarland } from "@/motifs/lisu";

<Lute className="h-24 w-auto" />
<PompomGarland count={7} className="w-full" />
```

Size them with `className` (they keep their shape). Add `title="Lisu crossbow"` when the drawing
means something on its own; without it, screen readers skip it as decoration.

## Colours

Each drawing reads the page's theme variables when they are set and falls back to Lisu colours
when they are not (`types.ts`):

| Variable | Used for |
|---|---|
| `--t-accent` | red cords, straps, pompoms |
| `--t-night` | black cord bands |
| `--t-metal`, `--t-metal-deep` | silver discs, arrow head, frets |
| `--t-stripe-1` … `6` | woven colours, beads |
| `--m-gold`, `--m-wood`, `--m-wood-light`, `--m-wood-dark`, `--m-rattan`, `--m-rattan-dark`, `--m-string` | gold beads, wood, rattan and strings |

`themeStyle()` in `src/themes/types.ts` sets the `--t-*` variables from a theme.

## Lisu (`lisu/`)

| Component | What it is |
|---|---|
| `Crossbow`, `CrossedCrossbows` | the Lisu crossbow, alone or crossed like a crest |
| `Lute` | the small three-string Lisu lute ("little guitar") with tassel |
| `Basket` | woven rattan basket with red strap, filled with white flowers (`flowers={false}` for empty) |
| `SilverDisc`, `SilverDiscRow` | the silver discs on the women's vest; a row of them with beads |
| `Pompom`, `PompomGarland` | woollen pompoms (`color`), a garland of them (`count`, `colors`) |
| `LisuCouple` | bride and groom in today's Lisu wedding dress, shaded (draft, for Classic and up; preview at `/motifs/couple`) |

`npm run dev`, then open `/motifs` to see every drawing in every theme.

## Adding another culture

Make a folder (for example `karen/`), draw each motif in the same way (use the colours from
`types.ts`, a `MotifProps` prop list, `aria-hidden` unless `title` is given), and export them
from its `index.ts`.
