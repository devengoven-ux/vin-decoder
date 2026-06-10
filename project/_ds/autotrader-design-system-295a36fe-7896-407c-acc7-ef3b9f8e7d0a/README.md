# AutoTrader Design System

> **The trusted motoring marketplace.**
> A design system for recreating well-branded AutoTrader interfaces and assets — for production work or throwaway prototypes, mocks and decks.

AutoTrader is a **vehicle marketplace** where consumers buy and sell cars, bikes and commercial vehicles, browse dealer stock, calculate car finance, read dealer ratings & reviews, and book services. It serves two primary audiences:

- **Consumers** — search/filter listings, shortlist & save vehicles, enquire with dealers, use tools (finance calculator, car valuation), compare cars.
- **Dealers / trade** — list stock, manage leads, advertise, build a rated storefront ("dealer trust" / verified badges).

The product is **responsive web + native mobile app** built mobile-first, with breakpoints up to Desktop HD. Core surfaces: **Search & Results**, **Vehicle Detail Page (VDP)**, **Home**, **Dealer pages**, **Tools & Services** (finance, valuations), and **Sell your car** flows.

## Sources

- **Figma:** `AutoTrader Design System.fig` (attached as a virtual filesystem). Pages: `Style-Guide`, `Components`, `Templates`, `Assets`, `Settings`. The Style Guide → *General*, *Fonts*, and *Shadow Effects* frames are the foundational token source; in-product component values (Buttons, Forms, Navigation) were cross-referenced for the colours/sizes that actually ship.
- No codebase or production URL was provided. Everything here is reconstructed from the Figma file. *Assume the reader may not have Figma access — this repo is self-sufficient.*

---

## Content Fundamentals

**Voice:** plain, confident, helpful — a knowledgeable mate who knows cars, not a salesman. Trust is the core brand promise ("The trusted motoring marketplace", "dealer-trust", "verified").

**Casing:** **Sentence case everywhere** — buttons, headings, nav, labels. Not Title Case. e.g. `Find a dealer`, `Car finance calculator`, `View finance calculator`, `Report listing / dealership`. Nav items are the rare exception that read as short noun labels (`Dealers`, `Buy a car`, `Tools & Services`).

**Person:** addresses the user as **you** ("Sell your car", "Save your search"). Brand refers to itself as **AutoTrader** / **we**. Imperative verbs lead CTAs: *Find, View, Save, Sell, Search, Enquire, Compare, Get*.

**Spelling:** South African / UK English — **"-our"** and **"-ise"** endings. Note **"Colours"**, not "Colors" (the style guide itself uses "Colours", "Neutral Colours", "Semantic Colours"). "Bakkie" is the local term for a pickup/LCV.

**Terminology:** *listing*, *dealer* / *dealership*, *stock*, *VDP* (vehicle detail page), *shortlist*, *enquiry*, *car finance*, *valuation*. Prices in Rand (**R**), e.g. `R 349 900`. Mileage in km.

**Emoji:** none. The brand never uses emoji in UI. Iconography carries all visual shorthand.

**Tone examples:**
- CTA: `Find a dealer` · `View finance calculator` · `Sell your car`
- Trust: `dealer-trust`, verified-dealer badges, star ratings & reviews
- Utility labels: `Car finance calculator`, `Car finance`, `Dealers`

---

## Visual Foundations

**The vibe:** clean, trustworthy, high-contrast and *practical*. White surfaces on a faint slate-50 page, generous hairline borders, soft low shadows. It looks like a modern marketplace — closer to a fintech/utility app than a flashy car brand. Blue does the work; red is a brand flourish.

### Colour
- **Action blue `#0987EB`** is the workhorse — every primary button, link, selected state and active control. Hover/pressed deepens to `#0060D0`. A bright `#4CCAFF` and tints (`#DBECFF`, `#B3D6FF`, `#F3F6FD`) support it.
- **AutoTrader red `#F00A36`** is reserved for the **logo** and occasional urgent/brand accents — it is *not* a general-purpose UI colour. Use sparingly.
- **Neutrals** are a custom slate scale: ink `#020617` for primary text, `#58667A` for body & default icons (the single most-used colour after white), `#9298A8` for placeholders, `#E9EEF4`/`#DBE2EA` for borders, `#F8FAFC` for page background.
- **Semantic** pairs — success green, error red `#E53E3E`, warning yellow/orange, info blue, highlight purple `#805AD5` — each with a strong tone and a light fill.
- See `colors_and_type.css` for the full token set and semantic role mapping.

### Type
- **Rubik** is the entire UI + heading typeface — Regular (400) and **Medium (500)**; Medium is the default UI weight. A clean geometric humanist sans; friendly but neutral.
- **Inter Bold (700)** is used specifically for **button / CTA labels** (16/24, 14/20, 12/16). This is a deliberate split — Rubik for content, Inter for actions.
- **Syncopate** appears rarely as a display/brand accent.
- Scale runs H1 72 → H6 24, then XL 20 / L 18 / Base 16 / Small 14 / XSmall 12. Headings use tight line-height (100–125%); body uses 130–140%. Letter-spacing is 0.

### Shape & depth
- **Corner radii:** buttons & inputs **6px**, larger fields/selects **8px**, cards & panels **12px**, large containers/sheets **24px**, chips/avatars fully **pill**.
- **Cards:** white fill, 12px radius, a 1px `#E9EEF4` hairline *or* a soft shadow (`--shadow-s`/`--shadow-m`), never both heavy. No coloured left-border accents.
- **Shadows** are low, neutral and diffuse — a 5-step elevation scale from `0 1px 2px rgba(0,0,0,.05)` up. No coloured or glowy shadows.
- **Borders** carry most of the structure: 1px hairlines in `#E9EEF4`/`#DBE2EA`; inputs darken their border to `#3D4B5E` on focus.

### Layout & motion
- **Mobile-first**, responsive to Desktop HD. 4px spacing grid (4/8/12/16/20/24/32/40/64). Comfortable but dense — it's a data-rich marketplace.
- **Backgrounds:** flat colour. Slate-50 page, white surfaces. **No gradients**, no textures, no hand-drawn illustration. Imagery = real vehicle & lifestyle **photography**.
- **Photography vibe:** bright, true-to-life, optimistic — real people (diverse, South African), dealership and ownership moments, plus clean studio vehicle shots on white. Warm and human, not moody.
- **Motion:** restrained and functional — short ease-in-out fades/slides, sheet & modal transitions. No bounce, no flourish.
- **States:** hover deepens blue (`#0987EB`→`#0060D0`); transparent buttons show a ~5% blue wash on hover; press = slightly darker (no shrink). Disabled = `#E9EEF4` border + muted text. Focus = darkened border ring on inputs.
- **Transparency/blur:** used for image protection scrims on photo overlays (e.g. dark `rgba(17,21,32,0.6)` gradients behind text on hero imagery) — not decorative glassmorphism.

---

## Iconography

AutoTrader ships a **custom 24×24 icon set** — not a third-party library.

- **Style:** ~2px stroke, rounded joins/caps, on a 24px grid; clean and geometric. Most icons have both an **outline** (default) and a **solid** variant. Default icon colour is **`#58667A`** (neutral-600); they recolour to blue when active/selected.
- **Automotive coverage** is the distinctive part: engine, gearbox/transmission, fuel & EV charging, CO₂, leaf (eco), 360° view, steering wheel, car seat, car door, odometer, plus a full set of **vehicle body-style silhouettes** (sedan, hatchback, SUV, coupé, MPV, station wagon, bakkie/LCV, minibus, and many motorbike types) in gray (unselected) / blue (selected) pairs.
- **Brand logo:** the **AutoTrader** wordmark ("Auto" red, "Trader" ink) with a stacked-parallelogram mark (red over blue). App icon = the parallelogram mark on white. Strapline: *"The trusted motoring marketplace."*
- **Emoji / unicode icons:** never used.

### What's copied into `assets/`
- `logo-mark.svg` — the red/blue parallelogram brand mark (recreated from exact Figma vector paths).
- `logo-wordmark.svg` — full "AutoTrader" wordmark, single-colour using `currentColor` (recolour via CSS `color`; ink for light backgrounds, white for dark/blue).
- `body-styles/` — sedan, suv, hatchback, coupe, wagon, mpv, bakkie silhouettes (copied SVGs; recolour via the `.bodystyle` mask technique in the UI kit).
- `photos/` — real vehicle & lifestyle photography pulled from the Figma file (studio SUV shots, dealership handshakes, ownership moments, an AutoTrader-branded event shot).

### Generic UI icons — substitution note ⚠️
The Figma file's generic icons are exported only as ambiguously-named `Vector.svg` files (one per folder, hundreds of them), impractical to map reliably. For generic UI glyphs (arrows, search, heart, bell, filter, etc.) the UI kits use **[Lucide](https://lucide.dev)** from CDN — a 2px-stroke rounded open-source set that closely matches AutoTrader's house style. **This is a substitution.** For production, replace with AutoTrader's own exported icon set. Brand-specific automotive silhouettes are *not* substituted — those are copied from the real file.

---

## Index / Manifest

Root files:
- **`README.md`** — this file. Context, content, visual foundations, iconography.
- **`colors_and_type.css`** — all design tokens: colours, type scale + semantic classes, radii, spacing, shadows. Import this in any artifact.
- **`SKILL.md`** — Agent-Skill front-matter so this system can be used as a downloadable skill.

Folders:
- **`assets/`** — `logo-mark.svg`, `logo-wordmark.svg`, `body-styles/*.svg`, `photos/*`.
- **`preview/`** — small HTML specimen cards that populate the Design System tab (type, colour, spacing, components, brand).
- **`ui_kits/`** — high-fidelity, interactive recreations of AutoTrader surfaces:
  - `ui_kits/web/` — responsive marketplace (home, search results, vehicle detail page, finance) with reusable JSX components.
- **`slides/`** — *not included* (no slide template was provided in the source).

> **Fonts:** Rubik, Inter and Syncopate are loaded from Google Fonts in `colors_and_type.css`. These match the Figma source (Rubik & Inter are exact; Syncopate exact). If you have licensed brand font files, drop them in `fonts/` and update the `@import`.
