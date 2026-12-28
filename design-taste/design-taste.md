# Rookiezz design taste

This file sums up the visual taste shown on the Rookiezz Pinterest profile
(`designrookiezz`). It is built from the 13 pins saved in
[`moodboard/`](moodboard/), which was every pin on the profile on 30 Nov 2026.
Twelve come from the **Website** board and one from **Quick Saves**.

Read this before any design work, and use it with the design skills in
`.claude/skills/`. Where a skill's general rule clashes with this file, this
file is the brand's own taste and wins.

## The short version

**Premium, cinematic, product-forward.** Most pins are near-black pages lit by
one warm glow (ember orange) or one electric hue (violet or magenta). They have
a single big confident headline, a hero image or 3D object that holds the
screen, and a lot of empty space. The light pins follow the same rule: a calm,
nearly white canvas with one strong colour moment.

| Pin | What it adds to the taste |
| --- | --- |
| 04 Lovro Podobnik, 07 Protect your data, 10 Intelligent Solutions | Black canvas, a glowing gradient light source, a centred headline |
| 09 Folioblox Creative Director | Black and burnt orange, a duotone portrait, black-and-white product photos |
| 05 Bodrin coffee | Warm espresso browns, a product with a splash, rounded cards |
| 02 Diesel watch, 03 Refreshin cans | Giant type with the product crossing it, flat bold colour fields |
| 01 Luscious dumplings | Bright food photo on an off-white texture, a serif headline, an orange button |
| 06 Masterpiece showcase, 12 Aeline, 08 Dashboard | Light, airy SaaS with floating UI cards and bento stat tiles |
| 11 Visite landscape | An illustrated full-bleed hero, layered parallax depth |
| 13 Quick Saves photo | Natural light, warm candid photography |

## Palette

> **Update, 30 Nov 2026:** the owner chose the Rookiezz logo's purple as the
> one brand accent, replacing Ember. The live tokens are in `src/app/globals.css`:
> background `#07050A`, surface `#141018`, raised `#221826`, hairline `#2A2430`,
> text `#F5F3F2` / `#A89FB0`, **accent (logo purple) `#A870B8`**, soft
> `#C99AE0`, deep `#4E2F5C`. Use dark text `#12081A` on accent buttons. The
> Ember values below are kept for history only. Still one accent per page.

> **Update, 24 Dec 2026:** the owner supplied a four-colour palette, now the
> live tokens in `src/app/globals.css`: orchid `#7F3AA1` (accent), violet
> `#5416B5` (gradient partner and hover), navy `#0F083B` (surfaces) and
> near-black `#0C0516` (background). Use white text on accent buttons. The home
> page is glass throughout (`src/components/home-glass.css`).

> **Update, 28 Dec 2026:** the owner made the **light theme the site default**.
> Dark is still there behind the sun/moon button, so design and check both.

Build pages on a **dark base with one accent**. Use the light set for
content-heavy or product-UI pages. Don't mix the two accents on one page.

### Dark set (default)

| Role | Hex | Notes |
| --- | --- | --- |
| Background | `#050405` | Near-black with a slight warm tint, not pure `#000` |
| Surface / card | `#131011` | Cards and nav bars sit just above the background |
| Raised surface | `#221826` | Hover, modals, a plum tint |
| Hairline / border | `#2A2326` | 1px dividers, card outlines |
| Text, primary | `#F5F3F2` | Warm off-white |
| Text, secondary | `#A59A96` | Body copy, captions |
| **Accent A: Ember** | `#F8581F` | Main call to action and glow (pins 07, 09, 10) |
| Ember deep | `#80331A` | Gradient tail, shadows of the glow |
| Ember soft | `#F87838` | Highlight inside gradients |

### Electric alternative (pick this *or* Ember)

| Role | Hex |
| --- | --- |
| **Accent B: Violet-magenta** | `#A808C8` |
| Deep indigo | `#17006C` |
| Pop pink (backdrop) | `#F2BBC2` |
| Sun yellow (button on indigo) | `#F8A818` |

### Light set

| Role | Hex | Notes |
| --- | --- | --- |
| Background | `#F6F4F7` | Soft lilac-tinted white |
| Surface | `#FFFFFF` | Cards |
| Muted panel | `#E5E4E8` | Section blocks, bento tiles |
| Lavender tint | `#DAD8E8` | Dashboard and UI backdrops |
| Text, primary | `#1E2030` | Ink navy, not pure black |
| Text, secondary | `#807298` | Muted violet-grey |
| Accent | `#F8581F` (Ember) or `#0878C8` (Ocean blue) | One per page |
| Highlight chip | `#D4F542` | Lime, only for small stat tags (pin 12) |

### Warm editorial set (food, café, lifestyle)

`#3C281F` espresso · `#614738` mocha · `#A58866` latte · `#E0DBD2` oat ·
`#F84808` chilli orange for the button.

## Typography

**The feel:** big, tight and confident headlines with calm, small body text.
The size jump between them is large (about 5 to 8 times). Headlines use a
geometric or grotesk sans with tight tracking, and the hero is usually centred.
Display type is sometimes huge enough to run off the edge, with the product
cutting across it (pins 02, 03, 11).

**Pairings, in order of fit:**

1. **Primary:** *Inter Tight* (headlines, 600–700, tracking -2% to -4%) with
   *Inter* (body, 400). This is the clean SaaS and agency look of pins 04, 06,
   07, 10 and 12.
2. **Editorial / portfolio:** *Clash Display* or *Space Grotesk* headlines with
   *Satoshi* or *Inter* body. This gives the bolder, more characterful
   "Creative Director" look of pin 09.
3. **Food / lifestyle:** *Fraunces* or *Playfair Display* serif headline with
   *DM Sans* body. This is the warm look of pin 01 ("Take a taste").
4. **Poster moments:** *Anton* or *Bebas Neue* in uppercase for one huge word
   behind a product (pins 02 and 03). Use it once per page at most.

**Scale guide (desktop):** hero 72–112px / line height 1.0 · H2 40–56px / 1.1 ·
H3 22–28px · body 16–18px / 1.6 · small labels 12–13px, uppercase, +6% tracking.

## Layout and spacing

- **One idea per screen.** The hero has a headline, one supporting line, one or
  two buttons and one strong visual. Nothing else.
- **Centred hero** for SaaS and agency pages. **Split hero** (text on the left,
  visual on the right) for product and food pages.
- **Generous space:** sections are separated by 120–160px on desktop and
  72–96px on mobile. Use an 8px spacing grid.
- **Container:** 1200–1280px max width with 24px gutters. Hero visuals may run
  full-bleed.
- **Logo strip** of greyed-out partner logos right under the hero.
- **Bento grids** for features and stats, in mixed tile sizes with one tile
  highlighted in the accent colour (pins 07, 08, 12).
- **Numbered steps on a vertical line** for process sections (pin 04).
- **Rounded corners:** 16–24px on cards, fully pill-shaped buttons and chips.
- **Pages inside a frame:** the reference pages often sit as a rounded card on
  a coloured backdrop. Echo this with rounded section panels.

## Image style

- **Products as heroes.** Shoot them sharp and clean on a plain or gradient
  backdrop, often with a dynamic touch such as a splash, tilt, float or shadow
  (cans, coffee cup, watch).
- **Glow light sources:** abstract 3D gradient shapes and planet-horizon arcs
  that light a dark page (pins 04, 07, 10).
- **People in duotone:** portraits washed in the accent colour, or black and
  white (pin 09).
- **Floating UI mockups:** real product screens shown as cards in 3D space with
  soft shadows (pins 06, 12).
- **Food and lifestyle:** bright, natural top-down shots with real textures
  (pins 01, 13).
- **Illustration**, when used, is rich and painterly with layered depth for
  parallax (pin 11). It is not flat clip-art.

## Motion vibe

Smooth, cinematic and scroll-driven, with nothing bouncy or cartoonish. A third
of the saved pins are motion videos ("parallax", "scroll animation lighting",
"transition"), so motion clearly matters.

- **Parallax depth:** foreground objects such as food, cans or birds move
  faster than the background as you scroll.
- **Scroll-lit glow:** the gradient light source brightens, shifts or rises as
  the section scrolls into view.
- **Staggered reveals:** headlines rise and fade in by line or by word, and
  cards follow 60–80ms apart.
- **Soft easing:** ease-out curves (for example `cubic-bezier(0.22, 1, 0.36, 1)`)
  over 400–700ms for reveals and 150–200ms for hovers.
- **Hover:** buttons brighten their glow and cards lift 2–4px. Nothing spins
  or wobbles.
- **Always** respect `prefers-reduced-motion` by swapping movement for a fade.

## Five things to avoid

1. **Rainbow pages.** Never use more than one accent colour per page, and never
   put Ember and Violet together.
2. **Pure `#000` and pure `#FFF` with no warmth.** The references are always
   slightly tinted (`#050405`, `#F6F4F7`), and flat absolutes look cheap.
3. **Stock-photo filler and generic clip-art icons.** Use real products, real
   UI or a crafted 3D glow instead.
4. **Crowded heroes.** Avoid several buttons, long paragraphs, carousels or
   small type above the fold. One headline and one visual is enough.
5. **Bouncy, gimmicky motion** such as spins, elastic overshoots or animations
   that block reading. Motion should feel like a camera move.
