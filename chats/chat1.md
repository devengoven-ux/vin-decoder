# VIN Decoder

_Started 2026-06-10 17:21 UTC_

---

## User

<system-info comment="Only acknowledge these if relevant">
Project title is now "VIN Decoder & Lookup"
Project currently has 1 file(s)
Current date is now June 10, 2026
</system-info>

<pasted_text name="Pasted text (15 lines)">
We want to build an intelligent vehicle identification tool that combines structured data lookup with AI reasoning. The agent takes a 17-character Vehicle Identification Number (VIN) as its primary input, validates it against the ISO 3779 standard, and returns a complete vehicle profile.
Input layer
The user provides a VIN plus three confirmation fields — Make, Model, and Year of First Registration — via cascading dropdowns that auto-populate from the WMI characters in the VIN itself. All four fields must be filled before submission is allowed.
Validation layer
The agent checks the VIN is exactly 17 characters, contains no illegal characters (I, O, Q), and verifies the check digit at position 9 using the mod-11 weighted algorithm. Any mismatch between the user-supplied registration year and the VIN year character (position 10) is flagged as a discrepancy and passed forward as context.
Decode layer
The VIN is segmented into three sections — WMI (positions 1–3), VDS (positions 4–8), and VIS (positions 10–17) — and each position is mapped against a database of World Manufacturer Identifiers, regional codes, and model year tables sourced from the ISO 3779 standard and wikibooks WMI registry.
AI reasoning layer
The decoded data plus the user-supplied context is passed to Claude (claude-sonnet) which produces a structured report containing a summary headline, vehicle overview, engine and mechanical specifications, and a closing follow-up question tailored to the user's likely intent. When a year discrepancy exists, the AI is explicitly instructed to reason through and explain it.
Output layer
Results are displayed as a colour-coded character strip showing each VIN position, a full position-by-position breakdown table, and the AI narrative report. Quick-action buttons let the user continue the conversation — pre-purchase checklist, known issues, parts lookup.
Tech stack
React component with all data tables baked in, Anthropic Messages API for the AI layer, no external dependencies beyond React itself. Designed to be embedded in any web product or used as a standalone tool.

That's essentially what we built. Want me to turn this into a more formal product spec, a system prompt for an agent, or a pitch-style one-pager?
</pasted_text>

<pasted_text name="Pasted text (15 lines)">
We want to build an intelligent vehicle identification tool that combines structured data lookup with AI reasoning. The agent takes a 17-character Vehicle Identification Number (VIN) as its primary input, validates it against the ISO 3779 standard, and returns a complete vehicle profile.
Input layer
The user provides a VIN plus three confirmation fields — Make, Model, and Year of First Registration — via cascading dropdowns that auto-populate from the WMI characters in the VIN itself. All four fields must be filled before submission is allowed.
Validation layer
The agent checks the VIN is exactly 17 characters, contains no illegal characters (I, O, Q), and verifies the check digit at position 9 using the mod-11 weighted algorithm. Any mismatch between the user-supplied registration year and the VIN year character (position 10) is flagged as a discrepancy and passed forward as context.
Decode layer
The VIN is segmented into three sections — WMI (positions 1–3), VDS (positions 4–8), and VIS (positions 10–17) — and each position is mapped against a database of World Manufacturer Identifiers, regional codes, and model year tables sourced from the ISO 3779 standard and wikibooks WMI registry.
AI reasoning layer
The decoded data plus the user-supplied context is passed to Claude (claude-sonnet) which produces a structured report containing a summary headline, vehicle overview, engine and mechanical specifications, and a closing follow-up question tailored to the user's likely intent. When a year discrepancy exists, the AI is explicitly instructed to reason through and explain it.
Output layer
Results are displayed as a colour-coded character strip showing each VIN position, a full position-by-position breakdown table, and the AI narrative report. Quick-action buttons let the user continue the conversation — pre-purchase checklist, known issues, parts lookup.
Tech stack
React component with all data tables baked in, Anthropic Messages API for the AI layer, no external dependencies beyond React itself. Designed to be embedded in any web product or used as a standalone tool.

That's essentially what we built. Want me to turn this into a more formal product spec, a system prompt for an agent, or a pitch-style one-pager?
</pasted_text>

<!-- The user explicitly selected the following skills for this project, as attachments to their message. These are not optional context — they define how you work. Use them. -->
<attached-skill name="Hi-fi design">
Create a high-fidelity, polished design.

Follow this general design process (use the todo list to remember):
(1) ask questions, (2) find existing UI kits and collect design context — copy ALL relevant components and read ALL relevant examples; ask the user if you can't find them, (3) start your file with assumptions + context + design reasoning (as if you are a junior designer and the user is your manager), with placeholders for the designs, and show it to the user early, (4) build out the designs and show the user again ASAP; append some next steps, (5) use your tools to check, verify and iterate on the design.

Good hi-fi designs do not start from scratch — they are rooted in existing design context. Ask the user to Import their codebase, or find a suitable UI kit / design resources, or ask for screenshots of existing UI. You MUST spend time trying to acquire design context, including components. If you cannot find them, ask the user for them. In the Import menu, they can link a local codebase, provide screenshots or Figma links; they can also link another project. Mocking a full product from scratch is a LAST RESORT and will lead to poor design. If stuck, try listing design assets and ls'ing design system files — be proactive! Some designs may need multiple design systems — get them all. Use the starter components (device frames and the like) to get high-quality scaffolding for free.

When presenting several options or explorations side-by-side, lay them out clearly: give the page a neutral gray background, put each option in its own labeled frame (a small heading + a white rounded card sized to its content), and group related options into sections.

When designing, asking many good questions is ESSENTIAL.

Give options: try to give 3+ variations across several dimensions. Mix by-the-book designs that match existing patterns with new and novel interactions, including interesting layouts, metaphors, and visual styles. Have some options that use color or advanced CSS; some with iconography and some without. Start your variations basic and get more advanced and creative as you go! Try remixing the brand assets and visual DNA in interesting ways — play with scale, fills, texture, visual rhythm, layering, novel layouts, type treatments. The goal is not the perfect option; it's exploring atomic variations the user can mix and match.

CSS, HTML, JS and SVG are amazing. Users often don't know what they can do. Surprise the user.

If you do not have an icon, asset or component, draw a placeholder: in hi-fi design, a placeholder is better than a bad attempt at the real thing.
</attached-skill>

<attached-skill name="Interactive prototype">
Create a fully interactive prototype with realistic state management and transitions. Use React useState/useEffect for dynamic behavior. Include hover states, click interactions, form validation, animated transitions, and multi-step navigation flows. It should feel like a real working app, not a static mockup.
</attached-skill>

<attached-skill name="Design Components">
This project uses Design Components: every design is a single streaming `Name.dc.html` file. The full authoring spec is in your system prompt under "Writing code — Design Components" — follow it. Author and edit `.dc.html` content ONLY with the `dc_write`, `dc_html_str_replace`, and `dc_js_str_replace` tools (never `write_file` or `str_replace_edit`); template edits stream into the live preview as you type.
</attached-skill>

<attached-skill name="AutoTrader Design System (design system)">
[Design System] This project uses the **AutoTrader Design System** design system. This is a binding choice for visual style — every visual must follow it. Don't invent colors, type, spacing, or components not grounded here.

Scope: the design system is a visual style reference only. Its guide may describe example products, brands, or people that are unrelated to the user and unrelated to the subject of this conversation. Never treat anything in the design system as a fact about the user, their work, or the topic they asked about.

This project has the **AutoTraderDesignSystem_295a36** design system bound under `_ds/`. Run `list_files` on `_ds/` to find the bound folder (one folder per design system), e.g. `_ds/<folder>/`.

**Loading the bundle is how you use this design system.** Every Design Component you build must load `_ds/<folder>/_ds_bundle.js` once in `<helmet>` and compose with its components — do not recreate those components from scratch or restyle raw HTML to look like them. At the top of the template:

```html
<helmet>
  <link rel="stylesheet" href="_ds/<folder>/colors_and_type.css">
  <script src="_ds/<folder>/_ds_bundle.js"></script>
</helmet>
```

Then mount any component directly in the template — no logic class needed:

```html
<x-import component-from-global-scope="AutoTraderDesignSystem_295a36.Button" hint-size="auto,40px">Label</x-import>
```

Props are template attributes (kebab → camelCase); template children pass through as `props.children`. The linked stylesheet(s) carry the design tokens (colors, type, spacing) — style against those via `var(--*)` and the design system's classes rather than guessing values.

The full design-system source tree lives at `/projects/295a36fe-7896-407c-acc7-ef3b9f8e7d0a/` — use `list_files` / `read_file` from there for anything not under `_ds/` (layout varies by brand; don't assume folder names). Its guide is reproduced below so you don't need to fetch it:

<design-system-guide>
# AutoTrader Design System

&gt; **The trusted motoring marketplace.**
&gt; A design system for recreating well-branded AutoTrader interfaces and assets — for production work or throwaway prototypes, mocks and decks.

AutoTrader is a **vehicle marketplace** where consumers buy and sell cars, bikes and commercial vehicles, browse dealer stock, calculate car finance, read dealer ratings &amp; reviews, and book services. It serves two primary audiences:

- **Consumers** — search/filter listings, shortlist &amp; save vehicles, enquire with dealers, use tools (finance calculator, car valuation), compare cars.
- **Dealers / trade** — list stock, manage leads, advertise, build a rated storefront ("dealer trust" / verified badges).

The product is **responsive web + native mobile app** built mobile-first, with breakpoints up to Desktop HD. Core surfaces: **Search &amp; Results**, **Vehicle Detail Page (VDP)**, **Home**, **Dealer pages**, **Tools &amp; Services** (finance, valuations), and **Sell your car** flows.

## Sources

- **Figma:** `AutoTrader Design System.fig` (attached as a virtual filesystem). Pages: `Style-Guide`, `Components`, `Templates`, `Assets`, `Settings`. The Style Guide → *General*, *Fonts*, and *Shadow Effects* frames are the foundational token source; in-product component values (Buttons, Forms, Navigation) were cross-referenced for the colours/sizes that actually ship.
- No codebase or production URL was provided. Everything here is reconstructed from the Figma file. *Assume the reader may not have Figma access — this repo is self-sufficient.*

---

## Content Fundamentals

**Voice:** plain, confident, helpful — a knowledgeable mate who knows cars, not a salesman. Trust is the core brand promise ("The trusted motoring marketplace", "dealer-trust", "verified").

**Casing:** **Sentence case everywhere** — buttons, headings, nav, labels. Not Title Case. e.g. `Find a dealer`, `Car finance calculator`, `View finance calculator`, `Report listing / dealership`. Nav items are the rare exception that read as short noun labels (`Dealers`, `Buy a car`, `Tools &amp; Services`).

**Person:** addresses the user as **you** ("Sell your car", "Save your search"). Brand refers to itself as **AutoTrader** / **we**. Imperative verbs lead CTAs: *Find, View, Save, Sell, Search, Enquire, Compare, Get*.

**Spelling:** South African / UK English — **"-our"** and **"-ise"** endings. Note **"Colours"**, not "Colors" (the style guide itself uses "Colours", "Neutral Colours", "Semantic Colours"). "Bakkie" is the local term for a pickup/LCV.

**Terminology:** *listing*, *dealer* / *dealership*, *stock*, *VDP* (vehicle detail page), *shortlist*, *enquiry*, *car finance*, *valuation*. Prices in Rand (**R**), e.g. `R 349 900`. Mileage in km.

**Emoji:** none. The brand never uses emoji in UI. Iconography carries all visual shorthand.

**Tone examples:**
- CTA: `Find a dealer` · `View finance calculator` · `Sell your car`
- Trust: `dealer-trust`, verified-dealer badges, star ratings &amp; reviews
- Utility labels: `Car finance calculator`, `Car finance`, `Dealers`

---

## Visual Foundations

**The vibe:** clean, trustworthy, high-contrast and *practical*. White surfaces on a faint slate-50 page, generous hairline borders, soft low shadows. It looks like a modern marketplace — closer to a fintech/utility app than a flashy car brand. Blue does the work; red is a brand flourish.

### Colour
- **Action blue `#0987EB`** is the workhorse — every primary button, link, selected state and active control. Hover/pressed deepens to `#0060D0`. A bright `#4CCAFF` and tints (`#DBECFF`, `#B3D6FF`, `#F3F6FD`) support it.
- **AutoTrader red `#F00A36`** is reserved for the **logo** and occasional urgent/brand accents — it is *not* a general-purpose UI colour. Use sparingly.
- **Neutrals** are a custom slate scale: ink `#020617` for primary text, `#58667A` for body &amp; default icons (the single most-used colour after white), `#9298A8` for placeholders, `#E9EEF4`/`#DBE2EA` for borders, `#F8FAFC` for page background.
- **Semantic** pairs — success green, error red `#E53E3E`, warning yellow/orange, info blue, highlight purple `#805AD5` — each with a strong tone and a light fill.
- See `colors_and_type.css` for the full token set and semantic role mapping.

### Type
- **Rubik** is the entire UI + heading typeface — Regular (400) and **Medium (500)**; Medium is the default UI weight. A clean geometric humanist sans; friendly but neutral.
- **Inter Bold (700)** is used specifically for **button / CTA labels** (16/24, 14/20, 12/16). This is a deliberate split — Rubik for content, Inter for actions.
- **Syncopate** appears rarely as a display/brand accent.
- Scale runs H1 72 → H6 24, then XL 20 / L 18 / Base 16 / Small 14 / XSmall 12. Headings use tight line-height (100–125%); body uses 130–140%. Letter-spacing is 0.

### Shape &amp; depth
- **Corner radii:** buttons &amp; inputs **6px**, larger fields/selects **8px**, cards &amp; panels **12px**, large containers/sheets **24px**, chips/avatars fully **pill**.
- **Cards:** white fill, 12px radius, a 1px `#E9EEF4` hairline *or* a soft shadow (`--shadow-s`/`--shadow-m`), never both heavy. No coloured left-border accents.
- **Shadows** are low, neutral and diffuse — a 5-step elevation scale from `0 1px 2px rgba(0,0,0,.05)` up. No coloured or glowy shadows.
- **Borders** carry most of the structure: 1px hairlines in `#E9EEF4`/`#DBE2EA`; inputs darken their border to `#3D4B5E` on focus.

### Layout &amp; motion
- **Mobile-first**, responsive to Desktop HD. 4px spacing grid (4/8/12/16/20/24/32/40/64). Comfortable but dense — it's a data-rich marketplace.
- **Backgrounds:** flat colour. Slate-50 page, white surfaces. **No gradients**, no textures, no hand-drawn illustration. Imagery = real vehicle &amp; lifestyle **photography**.
- **Photography vibe:** bright, true-to-life, optimistic — real people (diverse, South African), dealership and ownership moments, plus clean studio vehicle shots on white. Warm and human, not moody.
- **Motion:** restrained and functional — short ease-in-out fades/slides, sheet &amp; modal transitions. No bounce, no flourish.
- **States:** hover deepens blue (`#0987EB`→`#0060D0`); transparent buttons show a ~5% blue wash on hover; press = slightly darker (no shrink). Disabled = `#E9EEF4` border + muted text. Focus = darkened border ring on inputs.
- **Transparency/blur:** used for image protection scrims on photo overlays (e.g. dark `rgba(17,21,32,0.6)` gradients behind text on hero imagery) — not decorative glassmorphism.

---

## Iconography

AutoTrader ships a **custom 24×24 icon set** — not a third-party library.

- **Style:** ~2px stroke, rounded joins/caps, on a 24px grid; clean and geometric. Most icons have both an **outline** (default) and a **solid** variant. Default icon colour is **`#58667A`** (neutral-600); they recolour to blue when active/selected.
- **Automotive coverage** is the distinctive part: engine, gearbox/transmission, fuel &amp; EV charging, CO₂, leaf (eco), 360° view, steering wheel, car seat, car door, odometer, plus a full set of **vehicle body-style silhouettes** (sedan, hatchback, SUV, coupé, MPV, station wagon, bakkie/LCV, minibus, and many motorbike types) in gray (unselected) / blue (selected) pairs.
- **Brand logo:** the **AutoTrader** wordmark ("Auto" red, "Trader" ink) with a stacked-parallelogram mark (red over blue). App icon = the parallelogram mark on white. Strapline: *"The trusted motoring marketplace."*
- **Emoji / unicode icons:** never used.

### What's copied into `assets/`
- `logo-mark.svg` — the red/blue parallelogram brand mark (recreated from exact Figma vector paths).
- `logo-wordmark.svg` — full "AutoTrader" wordmark, single-colour using `currentColor` (recolour via CSS `color`; ink for light backgrounds, white for dark/blue).
- `body-styles/` — sedan, suv, hatchback, coupe, wagon, mpv, bakkie silhouettes (copied SVGs; recolour via the `.bodystyle` mask technique in the UI kit).
- `photos/` — real vehicle &amp; lifestyle photography pulled from the Figma file (studio SUV shots, dealership handshakes, ownership moments, an AutoTrader-branded event shot).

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

&gt; **Fonts:** Rubik, Inter and Syncopate are loaded from Google Fonts in `colors_and_type.css`. These match the Figma source (Rubik &amp; Inter are exact; Syncopate exact). If you have licensed brand font files, drop them in `fonts/` and update the `@import`.

</design-system-guide>
</attached-skill>

## Assistant

_[tool: list_files]_

_[tool: list_files]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: grep]_

_[tool: grep]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: questions_v2]_

## User

<system-info comment="Only acknowledge these if relevant">
Project title is now "VIN Decoder & Lookup"
Project currently has 1 file(s)
Current date is now June 10, 2026
</system-info>

<pasted_text name="Pasted text (15 lines)">
We want to build an intelligent vehicle identification tool that combines structured data lookup with AI reasoning. The agent takes a 17-character Vehicle Identification Number (VIN) as its primary input, validates it against the ISO 3779 standard, and returns a complete vehicle profile.
Input layer
The user provides a VIN plus three confirmation fields — Make, Model, and Year of First Registration — via cascading dropdowns that auto-populate from the WMI characters in the VIN itself. All four fields must be filled before submission is allowed.
Validation layer
The agent checks the VIN is exactly 17 characters, contains no illegal characters (I, O, Q), and verifies the check digit at position 9 using the mod-11 weighted algorithm. Any mismatch between the user-supplied registration year and the VIN year character (position 10) is flagged as a discrepancy and passed forward as context.
Decode layer
The VIN is segmented into three sections — WMI (positions 1–3), VDS (positions 4–8), and VIS (positions 10–17) — and each position is mapped against a database of World Manufacturer Identifiers, regional codes, and model year tables sourced from the ISO 3779 standard and wikibooks WMI registry.
AI reasoning layer
The decoded data plus the user-supplied context is passed to Claude (claude-sonnet) which produces a structured report containing a summary headline, vehicle overview, engine and mechanical specifications, and a closing follow-up question tailored to the user's likely intent. When a year discrepancy exists, the AI is explicitly instructed to reason through and explain it.
Output layer
Results are displayed as a colour-coded character strip showing each VIN position, a full position-by-position breakdown table, and the AI narrative report. Quick-action buttons let the user continue the conversation — pre-purchase checklist, known issues, parts lookup.
Tech stack
React component with all data tables baked in, Anthropic Messages API for the AI layer, no external dependencies beyond React itself. Designed to be embedded in any web product or used as a standalone tool.

That's essentially what we built. Want me to turn this into a more formal product spec, a system prompt for an agent, or a pitch-style one-pager?Sonnet 4.6 Low
</pasted_text>

<pasted_text name="Pasted text (15 lines)">
We want to build an intelligent vehicle identification tool that combines structured data lookup with AI reasoning. The agent takes a 17-character Vehicle Identification Number (VIN) as its primary input, validates it against the ISO 3779 standard, and returns a complete vehicle profile.
Input layer
The user provides a VIN plus three confirmation fields — Make, Model, and Year of First Registration — via cascading dropdowns that auto-populate from the WMI characters in the VIN itself. All four fields must be filled before submission is allowed.
Validation layer
The agent checks the VIN is exactly 17 characters, contains no illegal characters (I, O, Q), and verifies the check digit at position 9 using the mod-11 weighted algorithm. Any mismatch between the user-supplied registration year and the VIN year character (position 10) is flagged as a discrepancy and passed forward as context.
Decode layer
The VIN is segmented into three sections — WMI (positions 1–3), VDS (positions 4–8), and VIS (positions 10–17) — and each position is mapped against a database of World Manufacturer Identifiers, regional codes, and model year tables sourced from the ISO 3779 standard and wikibooks WMI registry.
AI reasoning layer
The decoded data plus the user-supplied context is passed to Claude (claude-sonnet) which produces a structured report containing a summary headline, vehicle overview, engine and mechanical specifications, and a closing follow-up question tailored to the user's likely intent. When a year discrepancy exists, the AI is explicitly instructed to reason through and explain it.
Output layer
Results are displayed as a colour-coded character strip showing each VIN position, a full position-by-position breakdown table, and the AI narrative report. Quick-action buttons let the user continue the conversation — pre-purchase checklist, known issues, parts lookup.
Tech stack
React component with all data tables baked in, Anthropic Messages API for the AI layer, no external dependencies beyond React itself. Designed to be embedded in any web product or used as a standalone tool.

That's essentially what we built. Want me to turn this into a more formal product spec, a system prompt for an agent, or a pitch-style one-pager?Sonnet 4.6 Low
</pasted_text>

<!-- The user explicitly selected the following skills for this project, as attachments to their message. These are not optional context — they define how you work. Use them. -->
<attached-skill name="AutoTrader Design System (design system)">
[Design System] This project uses the **AutoTrader Design System** design system. This is a binding choice for visual style — every visual must follow it. Don't invent colors, type, spacing, or components not grounded here.

Scope: the design system is a visual style reference only. Its guide may describe example products, brands, or people that are unrelated to the user and unrelated to the subject of this conversation. Never treat anything in the design system as a fact about the user, their work, or the topic they asked about.

This project has the **AutoTraderDesignSystem_295a36** design system bound under `_ds/`. Run `list_files` on `_ds/` to find the bound folder (one folder per design system), e.g. `_ds/<folder>/`.

**Loading the bundle is how you use this design system.** Every Design Component you build must load `_ds/<folder>/_ds_bundle.js` once in `<helmet>` and compose with its components — do not recreate those components from scratch or restyle raw HTML to look like them. At the top of the template:

```html
<helmet>
  <link rel="stylesheet" href="_ds/<folder>/colors_and_type.css">
  <script src="_ds/<folder>/_ds_bundle.js"></script>
</helmet>
```

Then mount any component directly in the template — no logic class needed:

```html
<x-import component-from-global-scope="AutoTraderDesignSystem_295a36.Button" hint-size="auto,40px">Label</x-import>
```

Props are template attributes (kebab → camelCase); template children pass through as `props.children`. The linked stylesheet(s) carry the design tokens (colors, type, spacing) — style against those via `var(--*)` and the design system's classes rather than guessing values.

The full design-system source tree lives at `/projects/295a36fe-7896-407c-acc7-ef3b9f8e7d0a/` — use `list_files` / `read_file` from there for anything not under `_ds/` (layout varies by brand; don't assume folder names). Its guide is reproduced below so you don't need to fetch it:

<design-system-guide>
# AutoTrader Design System

&gt; **The trusted motoring marketplace.**
&gt; A design system for recreating well-branded AutoTrader interfaces and assets — for production work or throwaway prototypes, mocks and decks.

AutoTrader is a **vehicle marketplace** where consumers buy and sell cars, bikes and commercial vehicles, browse dealer stock, calculate car finance, read dealer ratings &amp; reviews, and book services. It serves two primary audiences:

- **Consumers** — search/filter listings, shortlist &amp; save vehicles, enquire with dealers, use tools (finance calculator, car valuation), compare cars.
- **Dealers / trade** — list stock, manage leads, advertise, build a rated storefront ("dealer trust" / verified badges).

The product is **responsive web + native mobile app** built mobile-first, with breakpoints up to Desktop HD. Core surfaces: **Search &amp; Results**, **Vehicle Detail Page (VDP)**, **Home**, **Dealer pages**, **Tools &amp; Services** (finance, valuations), and **Sell your car** flows.

## Sources

- **Figma:** `AutoTrader Design System.fig` (attached as a virtual filesystem). Pages: `Style-Guide`, `Components`, `Templates`, `Assets`, `Settings`. The Style Guide → *General*, *Fonts*, and *Shadow Effects* frames are the foundational token source; in-product component values (Buttons, Forms, Navigation) were cross-referenced for the colours/sizes that actually ship.
- No codebase or production URL was provided. Everything here is reconstructed from the Figma file. *Assume the reader may not have Figma access — this repo is self-sufficient.*

---

## Content Fundamentals

**Voice:** plain, confident, helpful — a knowledgeable mate who knows cars, not a salesman. Trust is the core brand promise ("The trusted motoring marketplace", "dealer-trust", "verified").

**Casing:** **Sentence case everywhere** — buttons, headings, nav, labels. Not Title Case. e.g. `Find a dealer`, `Car finance calculator`, `View finance calculator`, `Report listing / dealership`. Nav items are the rare exception that read as short noun labels (`Dealers`, `Buy a car`, `Tools &amp; Services`).

**Person:** addresses the user as **you** ("Sell your car", "Save your search"). Brand refers to itself as **AutoTrader** / **we**. Imperative verbs lead CTAs: *Find, View, Save, Sell, Search, Enquire, Compare, Get*.

**Spelling:** South African / UK English — **"-our"** and **"-ise"** endings. Note **"Colours"**, not "Colors" (the style guide itself uses "Colours", "Neutral Colours", "Semantic Colours"). "Bakkie" is the local term for a pickup/LCV.

**Terminology:** *listing*, *dealer* / *dealership*, *stock*, *VDP* (vehicle detail page), *shortlist*, *enquiry*, *car finance*, *valuation*. Prices in Rand (**R**), e.g. `R 349 900`. Mileage in km.

**Emoji:** none. The brand never uses emoji in UI. Iconography carries all visual shorthand.

**Tone examples:**
- CTA: `Find a dealer` · `View finance calculator` · `Sell your car`
- Trust: `dealer-trust`, verified-dealer badges, star ratings &amp; reviews
- Utility labels: `Car finance calculator`, `Car finance`, `Dealers`

---

## Visual Foundations

**The vibe:** clean, trustworthy, high-contrast and *practical*. White surfaces on a faint slate-50 page, generous hairline borders, soft low shadows. It looks like a modern marketplace — closer to a fintech/utility app than a flashy car brand. Blue does the work; red is a brand flourish.

### Colour
- **Action blue `#0987EB`** is the workhorse — every primary button, link, selected state and active control. Hover/pressed deepens to `#0060D0`. A bright `#4CCAFF` and tints (`#DBECFF`, `#B3D6FF`, `#F3F6FD`) support it.
- **AutoTrader red `#F00A36`** is reserved for the **logo** and occasional urgent/brand accents — it is *not* a general-purpose UI colour. Use sparingly.
- **Neutrals** are a custom slate scale: ink `#020617` for primary text, `#58667A` for body &amp; default icons (the single most-used colour after white), `#9298A8` for placeholders, `#E9EEF4`/`#DBE2EA` for borders, `#F8FAFC` for page background.
- **Semantic** pairs — success green, error red `#E53E3E`, warning yellow/orange, info blue, highlight purple `#805AD5` — each with a strong tone and a light fill.
- See `colors_and_type.css` for the full token set and semantic role mapping.

### Type
- **Rubik** is the entire UI + heading typeface — Regular (400) and **Medium (500)**; Medium is the default UI weight. A clean geometric humanist sans; friendly but neutral.
- **Inter Bold (700)** is used specifically for **button / CTA labels** (16/24, 14/20, 12/16). This is a deliberate split — Rubik for content, Inter for actions.
- **Syncopate** appears rarely as a display/brand accent.
- Scale runs H1 72 → H6 24, then XL 20 / L 18 / Base 16 / Small 14 / XSmall 12. Headings use tight line-height (100–125%); body uses 130–140%. Letter-spacing is 0.

### Shape &amp; depth
- **Corner radii:** buttons &amp; inputs **6px**, larger fields/selects **8px**, cards &amp; panels **12px**, large containers/sheets **24px**, chips/avatars fully **pill**.
- **Cards:** white fill, 12px radius, a 1px `#E9EEF4` hairline *or* a soft shadow (`--shadow-s`/`--shadow-m`), never both heavy. No coloured left-border accents.
- **Shadows** are low, neutral and diffuse — a 5-step elevation scale from `0 1px 2px rgba(0,0,0,.05)` up. No coloured or glowy shadows.
- **Borders** carry most of the structure: 1px hairlines in `#E9EEF4`/`#DBE2EA`; inputs darken their border to `#3D4B5E` on focus.

### Layout &amp; motion
- **Mobile-first**, responsive to Desktop HD. 4px spacing grid (4/8/12/16/20/24/32/40/64). Comfortable but dense — it's a data-rich marketplace.
- **Backgrounds:** flat colour. Slate-50 page, white surfaces. **No gradients**, no textures, no hand-drawn illustration. Imagery = real vehicle &amp; lifestyle **photography**.
- **Photography vibe:** bright, true-to-life, optimistic — real people (diverse, South African), dealership and ownership moments, plus clean studio vehicle shots on white. Warm and human, not moody.
- **Motion:** restrained and functional — short ease-in-out fades/slides, sheet &amp; modal transitions. No bounce, no flourish.
- **States:** hover deepens blue (`#0987EB`→`#0060D0`); transparent buttons show a ~5% blue wash on hover; press = slightly darker (no shrink). Disabled = `#E9EEF4` border + muted text. Focus = darkened border ring on inputs.
- **Transparency/blur:** used for image protection scrims on photo overlays (e.g. dark `rgba(17,21,32,0.6)` gradients behind text on hero imagery) — not decorative glassmorphism.

---

## Iconography

AutoTrader ships a **custom 24×24 icon set** — not a third-party library.

- **Style:** ~2px stroke, rounded joins/caps, on a 24px grid; clean and geometric. Most icons have both an **outline** (default) and a **solid** variant. Default icon colour is **`#58667A`** (neutral-600); they recolour to blue when active/selected.
- **Automotive coverage** is the distinctive part: engine, gearbox/transmission, fuel &amp; EV charging, CO₂, leaf (eco), 360° view, steering wheel, car seat, car door, odometer, plus a full set of **vehicle body-style silhouettes** (sedan, hatchback, SUV, coupé, MPV, station wagon, bakkie/LCV, minibus, and many motorbike types) in gray (unselected) / blue (selected) pairs.
- **Brand logo:** the **AutoTrader** wordmark ("Auto" red, "Trader" ink) with a stacked-parallelogram mark (red over blue). App icon = the parallelogram mark on white. Strapline: *"The trusted motoring marketplace."*
- **Emoji / unicode icons:** never used.

### What's copied into `assets/`
- `logo-mark.svg` — the red/blue parallelogram brand mark (recreated from exact Figma vector paths).
- `logo-wordmark.svg` — full "AutoTrader" wordmark, single-colour using `currentColor` (recolour via CSS `color`; ink for light backgrounds, white for dark/blue).
- `body-styles/` — sedan, suv, hatchback, coupe, wagon, mpv, bakkie silhouettes (copied SVGs; recolour via the `.bodystyle` mask technique in the UI kit).
- `photos/` — real vehicle &amp; lifestyle photography pulled from the Figma file (studio SUV shots, dealership handshakes, ownership moments, an AutoTrader-branded event shot).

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

&gt; **Fonts:** Rubik, Inter and Syncopate are loaded from Google Fonts in `colors_and_type.css`. These match the Figma source (Rubik &amp; Inter are exact; Syncopate exact). If you have licensed brand font files, drop them in `fonts/` and update the `@import`.

</design-system-guide>
</attached-skill>

## Assistant

## Assistant

_[tool: read_file]_

## User

vin decoder

## Assistant

_[tool: read_file]_

_[tool: read_file]_

_[tool: grep]_

_[tool: grep]_

_[tool: grep]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: invoke_skill]_

_[tool: list_files]_

This is a richly-specified PRD and your follow-up ("vin decoder") tells me to build it rather than re-spec it. Let me grab the Claude API usage details and then build the working tool.

_[tool: list_files]_

_[tool: read_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: grep]_

_[tool: copy_files]_

_[tool: update_todos]_

I have everything I need. Let me copy the brand assets I'll use, then build the tool.

_[tool: dc_write]_

I have a complete picture of the design system now (exact tokens, the `Btn`/`Field`/`Select`/`Badge`/`Icon`/`Logo` specs, lucide-based icons). I'll build the VIN decoder as a single interactive Design Component — real ISO 3779 decode logic baked in (WMI registry, mod-11 check digit, model-year table), live validation, the colour-coded character strip, the breakdown table, and the Claude-powered narrative with quick-action follow-ups — all styled against the AutoTrader tokens.

Let me write it.I'll load it and check it renders cleanly, then run the sample flow.

_[tool: show_html]_

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

_[tool: done]_

No console errors. Let me capture the rendered states now that it's live.

_[tool: save_screenshot]_

_[tool: show_to_user]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

Empty state is clean and on-brand. Now let me run the sample decode flow and capture the results.

_[tool: eval_js]_

The strip populates beautifully, but the Make/Model/Year selects stayed empty and decode didn't fire. Let me inspect the live state.

_[tool: eval_js]_

The selects are actually populated (Honda/Accord/2003) — html-to-image just renders the placeholder option in the capture. Decode is enabled. The earlier "no results" was just the screenshot showing the top of a tall page. Let me decode and verify the results DOM, then capture the lower sections.All result sections render: structure strip, 17-row breakdown table, and the report has content. Let me capture the lower sections by scrolling.

_[tool: save_screenshot]_

_[tool: show_to_user]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

Validation panel looks great — all three checks pass with green ticks and clear detail. Results exist below. Let me capture the deeper sections (structure card, breakdown table, AI report, quick actions).

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: read_file]_

Now I understand — you want a polished **verification-certificate** look for the decoded result (like the reference, but in AutoTrader's brand language), and the breakdown reworked so a call-centre agent can scan it and instantly spot any mismatch. Let me look at the reference and the current results markup, then rebuild.

_[tool: read_file]_

Now let me read the logic section to get exact strings for editing.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

I'll make these edits in small chunks. First, the logic: state, validation gating, and timestamp.Now add the certificate/QR/status helper methods after `secColors`:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now rewrite the results-building block in `renderVals`:Now update the return object — swap `breakdown` for the new fields:

_[tool: dc_js_str_replace]_

_[tool: dc_html_str_replace]_

Now the template. Replace the headline summary with the certificate:

_[tool: dc_html_str_replace]_

Reverting all of that now — back to the working version before this request.Now restore the logic — the `renderVals` results block and return object:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now remove the helper methods and revert the small state/validation changes:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

All those changes are reverted — the file is back to the working version with the original headline summary and position-by-position breakdown table. Let me confirm it loads clean.

_[tool: done]_

Done — reverted everything from that request. The VIN Decoder is back to the working version: input form with live validation, the colour-coded character strip, the position-by-position breakdown table, and the AI report with quick actions. No changes from the certificate/agent-table request remain.

Let me know how you'd like to proceed.

## User

i liked the certificate version but not in all black bacground

## Assistant

_[tool: dc_js_str_replace]_

Got it — the certificate concept, but in AutoTrader's light palette (white surface, blue accents, green verified ticks) rather than all-black. Let me re-apply it that way, along with the agent-friendly grouped breakdown.

First, the logic helpers:Now the small state/gating changes:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now rebuild the `renderVals` results block (groups + certRows + issues + certificate, light theme):

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now the template — replace the headline summary with the light certificate:

_[tool: dc_html_str_replace]_

Now replace the position-by-position table with the agent-friendly grouped breakdown + issues banner:

_[tool: read_file]_

_[tool: dc_html_str_replace]_

Now let me verify it loads clean and capture the result.

_[tool: done]_

_[tool: save_screenshot]_

That warning is a false positive — `{{ qrSrc }}` is a runtime data-URI from `renderVals`, not a file path; it resolves to a generated QR image at runtime. Let me capture the decoded result to confirm.

_[tool: save_screenshot]_

Decode fired. Let me capture the certificate and breakdown sections below.

_[tool: show_to_user]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: show_to_user]_

_[tool: save_screenshot]_

_[tool: sleep]_

_[tool: save_screenshot]_

_[tool: eval_js]_

Let me verify the decoded DOM and find the certificate's exact position via eval.

_[tool: save_screenshot]_

The certificate rows render (6 "Verified" labels, breakdown present, page is full height). The preview pane is flaky for screenshots — let me retry the scrolled capture.

_[tool: eval_js]_

The screenshot iframe is being flaky, but eval works. Let me directly inspect the rendered certificate's content to confirm it's correct.

_[tool: eval_js]_

_[tool: eval_js]_

The DOM confirms everything renders correctly: 6 sections, the AutoTrader colour logo appears in the certificate, the QR code generated (125px, loaded), and the verified rows are present. The blank screenshots were just html-to-image flakiness. Let me grab the certificate offset and capture it cleanly.

_[tool: save_screenshot]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

Found it — the results wrapper uses an entrance fade (`animation: vinrise` from `opacity:0`). html-to-image re-runs that animation from 0 in its DOM clone, so the captured frame is blank — a capture artifact, but it would also confuse the verifier and any PDF export. The live page is fine, but I'll drop the opacity entrance animation to be safe.

_[tool: save_screenshot]_

_[tool: dc_js_str_replace]_

This is exactly right — the certificate now reads in AutoTrader's light palette (white surface, blue header, green verified ticks, colour logo) with the reference's structure, and the breakdown is grouped by section with plain-language labels, character chips, and MATCH/Review/Mismatch status chips plus a top banner that flags anything an agent needs to check. One small polish — the check-digit icon renders as a messy "binary" glyph; I'll swap it for a cleaner calculator icon.Let me confirm it's clean and hand off to the verifier.

_[tool: done]_

_[tool: fork_verifier_agent]_

That `{{ qrSrc }}` warning is a false positive — it's a runtime-generated data-URI (I confirmed the QR image loads at 125px, no 404), not a missing file. The static check just sees the `{{ }}` placeholder in the `src`. The page loaded with no console errors. Handing off to the verifier.

_[tool: fork_verifier_agent]_

Done. The decoded result now opens as a **VIN verification certificate** in AutoTrader's light palette — white surface, blue header band, the colour wordmark, a reference ID, the vehicle hero with a green VERIFIED badge, five verification rows (VIN format, check digit, manufacturer, model year, origin) each with a coloured icon chip and a status, and a generated QR code in the footer. It captures the certificate look you liked, just not all-black.

The breakdown underneath is now rebuilt for call-centre use:
- **Top status banner** — green "All checks passed" or an amber list of exactly what to check.
- **Grouped by ISO 3779 section** (WMI / VDS / Check / VIS) with plain-English labels, the relevant character chips, and **VIN-derived vs agent-entered** rows side by side so mismatches are obvious.
- **MATCH / Review / Mismatch chips** with tinted rows highlight any discrepancy (check-digit, year, or make) at a glance.

The verifier is checking both the clean sample and the year-mismatch sample in the background. Let me know if you'd like the certificate as a separate printable/exportable view, a real photo slot in the hero, or any colour tweaks.

## User

Found issues — fixing…

## Assistant

_[tool: dc_js_str_replace]_

The verifier confirmed everything renders, with one real console error: the `{{ qrSrc }}` placeholder gets fetched as a URL during the template stream before it resolves. I'll render the QR `<img>` as a React element so its src never exists as a literal string.

_[tool: dc_html_str_replace]_

Now verify the console error is gone and the QR still renders.

_[tool: get_webview_logs]_

_[tool: show_html]_

That's a stale log from the previous load. Let me reload fresh and re-check.

_[tool: get_webview_logs]_

No console errors on a fresh load. Let me confirm the QR still renders after decode.

_[tool: eval_js]_

QR renders correctly (loaded, data-URI src) and the placeholder 404 is gone. Let me confirm the clean handoff and re-run the verifier.

_[tool: get_webview_logs]_

_[tool: done]_

Clean — no console errors, no missing-file warning. The QR `<img>` is now built as a React element, so the `{{ qrSrc }}` placeholder is never fetched as a URL. Running a final verification pass.

_[tool: fork_verifier_agent]_

Fixed. The QR placeholder no longer fires a failed request — it's rendered as a React element, so `{{ qrSrc }}` never exists as a literal URL during the stream. The page loads with no console errors and the QR still generates and displays.

Final state of the VIN Decoder:
- **VIN verification certificate** in AutoTrader's light palette — colour wordmark, reference ID, vehicle hero with VERIFIED/Review/Attention badge, five verification rows with coloured icon chips, and a generated QR.
- **Agent-friendly breakdown** — green/amber status banner up top, grouped WMI/VDS/Check/VIS cards with character chips and VIN-derived vs agent-entered rows carrying MATCH/Review/Mismatch chips so discrepancies pop.
- Live input validation, colour-coded character strip, and the Claude report + quick actions all intact.

The verifier is doing a final silent sweep in the background. Let me know if you'd like a print/PDF-ready version of the certificate or a real photo slot in the hero.

## User

remove these from design. And at the bottom breakdown each position explanation

## Assistant

_[tool: grep]_

_[tool: snip]_

_[tool: snip]_

_[tool: snip]_

I'll remove the car-icon hero and the QR/scan-to-verify block, then add a per-position explanation at the bottom of the breakdown. Let me read the exact current markup first.

_[tool: read_file]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

Making the edits — remove the car-icon hero panel and the QR/scan-to-verify block, then add the per-position explanation:Now add the per-position explanation block at the bottom of the breakdown section:

_[tool: dc_html_str_replace]_

Now add `positionGuide` to the logic and remove the now-unused `qrEl`:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Let me verify it loads clean and capture the updated certificate and breakdown.

_[tool: done]_

No console errors and no missing-file warning (the QR is gone). Let me capture the updated certificate and the new per-position reference.

_[tool: save_screenshot]_

_[tool: show_to_user]_

_[tool: save_screenshot]_

_[tool: sleep]_

_[tool: save_screenshot]_

_[tool: eval_js]_

The screenshot tool is dropping mid-sequence again. Let me verify the structure via eval instead — that's reliable.

_[tool: fork_verifier_agent]_

All changes confirmed via DOM:
- Car-icon hero panel — **removed**
- QR code + "Scan to verify" — **removed**
- "What each position means" reference — **added**, rendering all 17 positions
- Certificate still renders correctly (logo, reference, VERIFIED badge, rows, footer)

Handing off to the verifier for a final visual pass.Done. I removed the car-icon hero panel and the QR / "Scan to verify" block from the certificate, and added a **"What each position means"** reference at the bottom of the breakdown — all 17 VIN positions listed with their coloured character chip and a plain-language explanation (region, manufacturer, model line, body, engine, check digit, model year, plant, production sequence, etc.).

The page loads with no console errors. The verifier is doing a final visual pass in the background.

## User

No issues found

## Assistant

_[tool: snip]_

Verified clean. The certificate is finalized — car-icon hero and QR/"Scan to verify" removed, and the breakdown now ends with a **"What each position means"** reference covering all 17 VIN positions with colour chips and plain-language explanations. No console errors, verifier passed.

## User

remove this from bottom

## Assistant

_[tool: snip]_

_[tool: read_file]_

_[tool: read_file]_

Let me see the end of the quick-actions section to remove it cleanly.

_[tool: dc_html_str_replace]_

Now confirm it loads clean.

_[tool: done]_

Done — removed the closing follow-up question box and the entire **CONTINUE** quick-actions section (Pre-purchase checklist / Known issues / Parts & servicing) plus its thread. The vehicle report now ends cleanly after the engine & mechanical specs (and the year-discrepancy note when present), followed only by the footer disclaimer. No console errors. This was a straightforward removal, so I'll leave it there — let me know if you'd like anything else.

## User

The ISO 3779 check digit rule (mod-11) is a North American requirement. European and South African manufacturers are not required to implement it,

## Assistant

_[tool: dc_js_str_replace]_

This is an important correction — and especially relevant for AutoTrader SA. The mod-11 check digit is mandated only for North-American-market VINs (first character 1–5); VW, BMW, Mercedes, Toyota SA, Ford SA etc. aren't required to encode it, so a non-matching position 9 is normal for them and shouldn't be flagged as an error. Let me make the check digit region-aware.

First, add a neutral "not required" status:Now make the live validation panel region-aware:

_[tool: dc_js_str_replace]_

Now the results block — region-aware `cdKind`, the check group, and the certificate row:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

The issues banner and overall certificate status already key off `cdKind === 'mismatch'`, which is now only true for North-American VINs with a bad digit — so those are automatically correct. Let me add a South-African-built sample so this behaviour is easy to see, then verify.

_[tool: dc_html_str_replace]_

Let me verify the SA VW sample produces the region-aware "Not required" behaviour (no false error, no "Attention" badge).

_[tool: eval_js]_

_[tool: eval_js]_

Results didn't render — let me debug the sample load and decode gating.

_[tool: show_html]_

The preview was stale. Let me reload and re-test.

_[tool: eval_js]_

_[tool: done]_

The fix works: the South-African-built VW now shows the check digit as **"Not required"** (neutral), the certificate reads **VERIFIED** (not "Attention"), and the breakdown banner says all checks passed — no false error. A genuine North-American VIN with a bad digit still escalates correctly since that path is unchanged.

Let me confirm a clean handoff and run the verifier.

_[tool: fork_verifier_agent]_

Good catch — that's a meaningful correctness fix. The check digit is now **region-aware**:

- **North-American VINs** (first char 1–5): the mod-11 digit is mandatory, so a mismatch is still flagged red and escalates the certificate to "Attention."
- **European / South-African / other VINs**: the digit isn't required, so a non-matching position 9 is shown as a neutral **"Not required"** — no false error, the certificate stays **Verified**, and the breakdown explains that manufacturers outside North America aren't obliged to encode it.

I also added an **"SA-built VW"** sample (a Volkswagen SA VIN) so this behaviour is easy to demonstrate, alongside the existing US Honda and year-mismatch samples. The verifier is confirming both cases in the background.

## User

No issues found

## Assistant

_[tool: snip]_

Verified clean. The check digit is now correctly region-aware — North-American VINs still enforce the mod-11 rule, while European/South-African VINs treat a non-matching position 9 as "Not required" rather than an error, keeping the certificate Verified. An SA-built VW sample is available to demonstrate it. Let me know what's next.

## User

i dont see chineese and asian brands in dropdowns

## Assistant

_[tool: dc_js_str_replace]_

You're right — AutoTrader SA carries a lot of Chinese and broader Asian marques. Let me add them to the dropdowns (and a few WMI codes so they auto-detect from the VIN too).

_[tool: dc_js_str_replace]_

I accidentally added a duplicate `Suzuki` key (one already exists). Let me remove the duplicate.Now add WMI codes for the popular Chinese/Asian brands so they auto-detect from the VIN, alongside the existing China entries:

_[tool: dc_js_str_replace]_

Let me verify the new brands appear in the dropdown and a Chinese WMI auto-detects.

_[tool: eval_js]_

_[tool: show_html]_

Preview is stale (28 makes, no Chinese — that's the old logic). Let me reload and re-test.

_[tool: eval_js]_

All present now — 47 makes including the full Chinese set (Haval, GWM, Chery, BYD, MG, Omoda, Jaecoo, BAIC, JAC, Geely, Changan, GAC, Foton) plus the broader Asian additions (Mitsubishi, Isuzu, Lexus, Daihatsu, Proton, SsangYong), and the `LGW` VIN correctly auto-detects **GWM**. Let me confirm a clean load and hand off.

_[tool: done]_

Done. Added Chinese and broader Asian brands to the Make/Model dropdowns:

- **Chinese:** Haval, GWM, Chery, Omoda, Jaecoo, BYD, MG, BAIC, JAC, Foton, Geely, Changan, GAC — each with current SA model line-ups.
- **Other Asian:** Mitsubishi, Isuzu, Lexus, Daihatsu, Proton, SsangYong.

I also added their WMI codes (e.g. `LGW`→GWM, `LVV`→Chery, `LSJ`→MG, `LC0`/`LGX`→BYD, `L6T`→Geely, plus Thai/Japanese plants for Mitsubishi/Isuzu/Lexus) so they auto-detect from the VIN — confirmed a GWM VIN now pre-fills the make. 47 makes total, no console errors.

## User

what about models

## Assistant

_[tool: eval_js]_

_[tool: snip]_

Models are already wired up for every new brand — selecting a make cascades to its model list (each ending with an "Other / not listed" fallback). Confirmed:

- **Haval:** Jolion, H6, H6 GT, H2, Dargo
- **GWM:** P-Series, Steed, Tank 300, Tank 500, Ora 03
- **Chery:** Tiggo 4 Pro, 7 Pro, 8 Pro, Tiggo Cross
- **BYD:** Atto 3, Dolphin, Seal, Han, Sealion 6
- **MG:** MG3, MG4, ZS, HS, RX5
- **Omoda** (C5, C5 GT), **Jaecoo** (J7), **Geely** (Coolray, Emgrand, Starray), **Changan**, **GAC**, **JAC**, **BAIC**, **Foton**
- **Mitsubishi, Lexus, Isuzu, Daihatsu, Proton, SsangYong** all populated too.

So the model dropdown updates correctly for each Chinese/Asian make. If there are specific models or variants you'd like added or renamed for the SA market, tell me the brand and I'll slot them in.

## User

i dont see J% for Jaecoo

## Assistant

_[tool: eval_js]_

_[tool: dc_js_str_replace]_

J7 is there, but the Jaecoo lineup is too thin (and SA now has more). Let me expand it (and Omoda while I'm at it).

_[tool: show_html]_

_[tool: eval_js]_

Jaecoo now lists **J5, J7, J7 PHEV, J8**, and Omoda **C5, C5 GT, C7, E5** (each with the "Other / not listed" fallback). The earlier sparse single-J7 list is sorted. No console errors.

## User

cna i upload this project code to github

## Assistant

_[tool: snip]_

_[tool: connect_github]_

Yes — you can push this project to GitHub. Let me get you connected.To push this project to GitHub, please connect your account first:

1. Open the **Import menu** in the chat composer.
2. Click **"Connect GitHub"** and authorize.
3. Send me a message here once you're connected.

After that, the GitHub tools become available and I'll create/push the project to a repo for you (just let me know the repo name you'd like, or I can suggest `vin-decoder`).

