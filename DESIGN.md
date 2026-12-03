---
name: "Upwork Tools"
description: "Auction Lot Report visual system for local-first Upwork job and client intelligence."
colors:
  spruce-primary: "oklch(0.436 0.095 164.8)"
  spruce-foreground: "oklch(1 0 0)"
  spruce-surface: "oklch(0.962 0.022 164.8)"
  spruce-border: "oklch(0.84 0.055 164.8)"
  spruce-ink: "oklch(0.365 0.088 164.8)"
  dark-spruce-primary: "oklch(0.773 0.153 163.2)"
  dark-spruce-surface: "oklch(0.255 0.042 164.8)"
  dark-spruce-border: "oklch(0.39 0.075 164.8)"
  dark-spruce-ink: "oklch(0.83 0.13 163.2)"
  ochre-warning: "oklch(0.555 0.145 58.2)"
  ochre-foreground: "oklch(0.35 0.092 55)"
  ochre-surface: "oklch(0.968 0.026 78)"
  ochre-border: "oklch(0.855 0.075 72)"
  dark-ochre-warning: "oklch(0.769 0.165 70.1)"
  dark-ochre-foreground: "oklch(0.905 0.085 78)"
  dark-ochre-surface: "oklch(0.245 0.042 62)"
  dark-ochre-border: "oklch(0.41 0.085 62)"
  crimson-destructive: "oklch(0.514 0.198 14.2)"
  crimson-foreground: "oklch(1 0 0)"
  crimson-surface: "oklch(0.968 0.018 14.2)"
  crimson-border: "oklch(0.865 0.055 14.2)"
  dark-crimson-destructive: "oklch(0.712 0.175 13.4)"
  dark-crimson-surface: "oklch(0.25 0.045 14)"
  dark-crimson-border: "oklch(0.42 0.095 14)"
  ivory-background: "oklch(0.982 0.005 84.56)"
  band-white: "oklch(1 0 0)"
  paper-muted: "oklch(0.961 0.008 84.56)"
  hairline-border: "oklch(0.909 0.011 84.56)"
  ink-foreground: "oklch(0.215 0.009 248.3)"
  slate-muted-foreground: "oklch(0.493 0.015 251.8)"
  dark-ink-background: "oklch(0.184 0.006 248.3)"
  dark-charcoal-band: "oklch(0.217 0.01 255.5)"
  dark-muted-surface: "oklch(0.248 0.012 255.5)"
  dark-hairline-border: "oklch(0.293 0.013 255.5)"
  dark-ivory-foreground: "oklch(0.967 0.006 84.56)"
  dark-slate-muted: "oklch(0.708 0.015 254.6)"
typography:
  display:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
  headline:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  body:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
    fontFeature: "tnum"
rounded:
  none: "0px"
  sm: "0.3rem"
  md: "0.4rem"
  lg: "0.5rem"
  xl: "0.7rem"
  pill: "1.3rem"
  full: "9999px"
spacing:
  tight: "6px"
  base: "8px"
  header-y: "8px"
  disclosure-y: "10px"
  band-y: "12px"
  hero-y: "14px"
  disclosure-x: "14px"
  band-x: "16px"
  section-gap: "32px"
components:
  button-primary:
    backgroundColor: "{colors.spruce-primary}"
    textColor: "{colors.spruce-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  button-primary-xs:
    backgroundColor: "{colors.spruce-primary}"
    textColor: "{colors.spruce-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 8px"
    height: "24px"
  button-outline:
    backgroundColor: "{colors.ivory-background}"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  button-outline-xs:
    backgroundColor: "{colors.ivory-background}"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 8px"
    height: "24px"
  button-secondary:
    backgroundColor: "{colors.paper-muted}"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  button-destructive:
    backgroundColor: "{colors.crimson-surface}"
    textColor: "{colors.crimson-destructive}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  badge-success:
    backgroundColor: "{colors.spruce-surface}"
    textColor: "{colors.spruce-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
    height: "20px"
  badge-warning:
    backgroundColor: "{colors.ochre-surface}"
    textColor: "{colors.ochre-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
    height: "20px"
  badge-destructive:
    backgroundColor: "{colors.crimson-surface}"
    textColor: "{colors.crimson-destructive}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
    height: "20px"
  badge-neutral:
    backgroundColor: "{colors.paper-muted}"
    textColor: "{colors.slate-muted-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
    height: "20px"
  badge-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
    height: "20px"
  alert-warning-band:
    backgroundColor: "{colors.ochre-surface}"
    textColor: "{colors.ochre-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  alert-destructive-card:
    backgroundColor: "{colors.crimson-surface}"
    textColor: "{colors.crimson-destructive}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "8px 10px"
  alert-success-card:
    backgroundColor: "{colors.band-white}"
    textColor: "{colors.spruce-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "8px 10px"
  input-default:
    backgroundColor: "transparent"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "4px 10px"
    height: "32px"
  card-surface:
    backgroundColor: "{colors.band-white}"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "16px"
  band-header:
    backgroundColor: "{colors.paper-muted}"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
  ledger-row:
    backgroundColor: "{colors.band-white}"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 0"
  disclosure-summary:
    backgroundColor: "{colors.paper-muted}"
    textColor: "{colors.ink-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
---

# Design System: Upwork Tools

## Overview

**Creative North Star: "The Auction Lot Report"**

Upwork Tools renders every Upwork job as a factual, high-density auction lot sheet designed for rapid side-by-side appraisal across 10 to 30 open browser tabs. Instead of stacked SaaS hero cards, marketing gradients, or opaque algorithmic grades, the popup lays out verified client provenance, real budget, disqualifying notices, and the single primary Exact Proposals count in crisp, edge-to-edge ruled bands on warm archival paper.

The system is calm, matte, and strictly legible in both archival ivory light mode and deep carbon dark mode. Every visual choice serves the product's local-first, non-speculative contract: valid zeroes stay zero, missing fields soften cleanly to muted ink without visual alarm, and color carries fixed semantic meaning rather than decoration.

**Key Characteristics:**
- Edge-to-edge 1px hairline-ruled bands on archival ivory paper (`oklch(0.982 0.005 84.56)`) and deep carbon ink (`oklch(0.184 0.006 248.3)`), with zero nested cards or drop shadows inside the popup.
- Fixed one-to-one state color semantics: Deep Spruce for verified provenance and primary actions, Warm Ochre for notices and warnings, and Auction Crimson for filled, unmatched, or error states.
- Zero-latency local system sans typography with `tabular-nums` alignment on every figure and a strict 12px (`0.75rem`) readability floor.
- Flush-right provenance ledgers paired with native `<details>` disclosures and an accessible, keyboard-navigable SVG proposal progression chart.

## Colors

A restrained archival-paper neutral foundation paired with three strict, non-overlapping semantic hues expressed canonically in OKLCH across light (`:root`) and dark (`.dark`) themes in `src/entrypoints/popup/style.css`.

### Primary
- **Deep Spruce** (`oklch(0.436 0.095 164.8)` / dark Bright Spruce `oklch(0.773 0.153 163.2)`): Primary interactive actions (Save to watchlist), verified payment provenance, high-signal numeric accents (Interview Rate, positive Total Spend, Hire Rate ≥ 50%), active focus rings, brand status dot, and the proposal progression SVG stroke and active capture node.
- **Spruce Foreground** (`oklch(1 0 0)` / dark Carbon Ink `oklch(0.184 0.006 248.3)`): High-contrast label ink on solid primary buttons and badges.
- **Spruce Wash Surface** (`oklch(0.962 0.022 164.8)` / dark `oklch(0.255 0.042 164.8)`): Tinted fill for `OPEN` status badges, `Top Client` and `Repeat Context` badges, and the empty-state radar icon container.
- **Spruce Hairline Border** (`oklch(0.84 0.055 164.8)` / dark `oklch(0.39 0.075 164.8)`): 1px stroke framing spruce badges and success status alerts.
- **Spruce Ink** (`oklch(0.365 0.088 164.8)` / dark `oklch(0.83 0.13 163.2)`): Darkened (or lightened in dark mode) spruce text sitting on `Spruce Wash Surface` for reliable contrast.

### Secondary
- **Warm Ochre** (`oklch(0.555 0.145 58.2)` / dark Amber Ochre `oklch(0.769 0.165 70.1)`): Warning icons, warning bullet markers, client star rating fills, and light-mode theme indicator icon.
- **Ochre Ink** (`oklch(0.35 0.092 55)` / dark `oklch(0.905 0.085 78)`): Body and label ink inside condition notice strips, requirement badges, and visitor Personal Fit bands.
- **Ochre Wash Surface** (`oklch(0.968 0.026 78)` / dark `oklch(0.245 0.042 62)`): Full-bleed fill for the Condition Notice Strip (`WarningStrip`), `Public Job View` badges, history-storage fallback alerts, and visitor Personal Fit banners.
- **Ochre Hairline Border** (`oklch(0.855 0.075 72)` / dark `oklch(0.41 0.085 62)`): 1px rule separating warning bands and framing warning badges.

### Tertiary
- **Auction Crimson** (`oklch(0.514 0.198 14.2)` / dark Rose Crimson `oklch(0.712 0.175 13.4)`): `FILLED` job status badges, `Not matched` qualification states, popup read-error icons, destructive clear-data actions, and invalid form states.
- **Crimson Foreground** (`oklch(1 0 0)` / dark `oklch(0.184 0.006 248.3)`): Contrast ink for solid destructive fills.
- **Crimson Wash Surface** (`oklch(0.968 0.018 14.2)` / dark `oklch(0.25 0.045 14)`): Soft rose wash for destructive badges, error icon wells, and error alerts.
- **Crimson Hairline Border** (`oklch(0.865 0.055 14.2)` / dark `oklch(0.42 0.095 14)`): 1px stroke framing destructive badges and error alerts.

### Neutral
- **Archival Ivory Ground** (`oklch(0.982 0.005 84.56)` / dark Carbon Ink `oklch(0.184 0.006 248.3)`): Base document canvas, Lot Header band, empty/loading surfaces, outline button ground, and Options page background.
- **Crisp Band White** (`oklch(1 0 0)` / dark Elevated Charcoal `oklch(0.217 0.01 255.5)`): Primary data band surface (Exact Proposals, Applicant History, Client Track Record, Client Pay Profile, Your Fit & Rates, expanded disclosure bodies) and Options `Card` surface.
- **Warm Paper** (`oklch(0.961 0.008 84.56)` / dark Muted Charcoal `oklch(0.248 0.012 255.5)`): Secondary structural wash for the Top Utility Bar, section band headers, collapsed disclosure `<summary>` bars, neutral badges, and the popup footer.
- **Hairline Rule** (`oklch(0.909 0.011 84.56)` / dark Slate Rule `oklch(0.293 0.013 255.5)`): Universal 1px separator across band borders, ledger row dividers, 3-column metric grid dividers, chart baselines, and input strokes.
- **Charcoal Ink** (`oklch(0.215 0.009 248.3)` / dark Warm Off-White `oklch(0.967 0.006 84.56)`): Primary reading ink for job titles, Exact Proposals hero figure, budget figures, section titles, and resolved ledger values.
- **Slate Graphite** (`oklch(0.493 0.015 251.8)` / dark Cool Slate `oklch(0.708 0.015 254.6)`): Secondary ink for ledger keys, unavailable placeholders (`Not available`, `Not provided`), metadata bullets, timestamps, and chart helper notes.

### Named Rules
**The One-to-One State Hue Rule.** Spruce means verified provenance or primary action, ochre means notice or warning, and crimson means filled, unmatched, or error. Never repurpose a semantic hue for decorative badges or general emphasis.

**The Muted Absence Rule.** Missing or unavailable upstream fields (`Not available`, `Not provided`, `Not tracked`) always render in regular-weight `Slate Graphite` (`--muted-foreground`), never in crimson or bold ink. Absence of data is a normal factual state, not an error.

## Typography

**Display Font:** System UI Sans (`ui-sans-serif, system-ui, sans-serif`)
**Body Font:** System UI Sans (`ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** System UI Sans with OpenType tabular figures (`font-variant-numeric: tabular-nums`)

**Character:** Utilitarian, zero-network-latency system typography built for instant extension popup boot and effortless vertical scanning of aligned financial and proposal figures.

### Hierarchy
- **Display** (800 ExtraBold, `2.25rem` / 36px, line-height `1`, tracking `-0.025em`, `tabular-nums`): Reserved exclusively for the primary `Exact Proposals` hero count. Note: the surface direction contract targeted 40px, and the shipped build settled cleanly on Tailwind's 36px (`2.25rem`) step to preserve above-the-fold density inside the 390px frame.
- **Headline** (700 Bold, `1.5rem` / 24px scaling to `1.875rem` / 30px at `sm`, line-height `1.2`, tracking `-0.025em`): Options/Settings page `<h1>` title.
- **Title** (700 Bold, `1rem` / 16px, line-height `1.375`, tracking `-0.025em`): Popup Lot Header job title (2-line clamp), `EmptyState` heading, `Interview Rate` highlight (`tabular-nums`), and Options card titles (weight 600).
- **Body** (400 Regular / 500 Medium / 700 Bold, `0.875rem` / 14px, line-height `1.43`): Lot budget figure (700 Bold `tabular-nums`), 3-column metric strip values (700 Bold `tabular-nums`), default buttons and inputs (500 Medium), alert descriptions, and Options page prose (`max-w-2xl`).
- **Label** (600 SemiBold / 500 Medium / 400 Regular, `0.75rem` / 12px, line-height `1.33`): Brand wordmark (700 Bold), band section headers (600 SemiBold), ledger keys (400 Regular) and values (600 SemiBold `tabular-nums`), pill badges (500 Medium `tabular-nums`), disclosure summaries, metadata rows, chart readouts, and popup footers.

### Named Rules
**The Tabular Figures Rule.** Every numeric count, currency figure, percentage, rating, ratio, and capture timestamp uses `tabular-nums` so numbers align cleanly down flush-right ledger columns and never jitter when scrubbing chart captures.

**The 12px Legibility Floor.** No popup text drops below `0.75rem` (12px). Section headers use sentence/title-case 12px SemiBold without uppercase micro-kickers or tracked eyebrow labels.

## Layout

The extension spans two deliberately differentiated surfaces that share the same OKLCH token sheet (`src/entrypoints/popup/style.css`):

- **Extension Action Popup (`390px` fixed width, `520px` minimum height):** Locks `html`, `body`, and `#root` to `390px` with persistent vertical scrollbar reservation (`overflow-y: scroll; scrollbar-gutter: stable`) so opening `<details>` disclosures never causes horizontal layout shift. Content stacks vertically in full-bleed bands separated by `1px` bottom borders (`--border`) with `16px` (`px-4`) horizontal band padding (`14px` / `px-3.5` inside disclosures) and `8px`–`14px` vertical band padding.
- **Above-the-Fold Popup Sequence:** Top Utility Bar (`py-2 px-4`) → Lot Header band (status/viewer badges left, budget flush-right, 2-line title, dot-separated metadata, optional observed application row) → conditional Warning Strip band → Exact Proposals hero band (36px count left, Interview Rate right, 3-column hairline-divided `Interviews / Hired / Positions` strip, client last active footer) → Applicant History band (interactive 320×104 SVG chart + live capture readout + adaptive 1–3 column delta strip) → Application Outcomes / Client Track Record / Client Pay Profile / Your Fit & Rates ledgers → native `<details>` disclosures → Warm Paper footer.
- **Options / Settings Page (`max-w-4xl` / `896px` centered container):** Single-column stacked sections separated by `32px` (`space-y-8`) with `16px` horizontal / `32px` vertical page padding (`px-4 py-8`) expanding to `32px` horizontal / `48px` vertical (`sm:px-8 sm:py-12`) at the `640px` (`sm`) breakpoint, where summary overview links shift from 1 column to 3 columns (`grid-cols-1 sm:grid-cols-3`).

### Named Rules
**The Edge-to-Edge Band Rule.** Inside the 390px popup, sections run full width from edge to edge and separate via 1px hairline rules and paper-tone alternation—never inset cards with outer margins.

**The Flush-Right Ledger Rule.** Key-value provenance rows (`LedgerRow`) anchor the muted label flush-left and the bold tabular value (plus optional muted subvalue) flush-right on a single baseline with a `12px` (`gap-3`) minimum gutter and `8px` (`py-2`) vertical padding.

## Elevation & Depth

The Auction Lot Report popup is **completely flat**: zero drop shadows appear anywhere in `src/entrypoints/popup/`. Hierarchy is built strictly through three-step archival paper tonal layering (`Archival Ivory` ground → `Crisp Band White` data bands → `Warm Paper` utility and header strips) reinforced by crisp `1px` hairline rules (`--border`).

On the full-tab Options surface, floating overlays (`AlertDialogContent`) introduce elevation only when interrupting the document plane over a dimmed backdrop scrim (`bg-black/40 backdrop-blur-xs`). Standard Options `Card` containers remain shadow-free and separate from the ivory ground with a `1px` inset ring (`ring-1 ring-foreground/10`).

### Shadow Vocabulary
- **Flat Band / Card (`box-shadow: none`)**: Default for every popup band, disclosure, button, badge, and Options `Card`.
- **Modal Dialog Elevated (`box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`)**: Used solely on `AlertDialogContent` (confirming destructive local-data clears) above a `bg-black/40` backdrop scrim.

### Named Rules
**The Flat-Paper Rule.** Popup surfaces carry zero drop shadows at rest or on hover. Convey containment and hierarchy through tonal paper steps and 1px hairline rules alone.

## Shapes

Form language contrasts crisp rectilinear page geometry against compact rounded interactive controls:

- **Structural Bands & Disclosures (`0px` / `rounded-none`):** All popup bands, band alerts (`Alert appearance="band"`), section headers, and `<details>` containers run flush with square corners.
- **Compact Controls (`0.4rem` / `6.4px` via `--radius-md`):** Extra-small and small utility buttons (`xs`, `sm`, `icon-xs`, `icon-sm`), tooltips, and skeleton bars.
- **Standard Controls & Inset Alerts (`0.5rem` / `8px` via `--radius` / `--radius-lg`):** Default and large buttons, text inputs, textareas, inline `Alert appearance="card"`, and empty-state icon containers.
- **Options Cards & Modal Dialogs (`0.7rem` / `11.2px` via `--radius-xl`):** Full-tab Options `Card` containers and `AlertDialogContent` modals.
- **Status Pills & Indicators (`1.3rem` / `20.8px` via `--radius-4xl`, and `9999px` full):** All `Badge` pills (`20px` height with pill end-caps), the `8px` brand status dot, `6px` warning list bullets, and `6px` custom scrollbar thumbs.

## Components

Controls are tactile, compact, and understated—built on `@base-ui/react` primitives and Lucide SVG icons (`12px`–`16px` stroke icons) with immediate `:focus-visible` spruce rings (`2px` outline or `3px` `ring-ring/50`) and subtle `1px` active press feedback (`active:translate-y-px`).

### Buttons
Compact action controls with predictable heights (`24px` `xs`, `28px` `sm`, `32px` `default`, `36px` `lg`) and icon-only square variants.
- **Shape:** Gently rounded (`8px` default/lg; `6.4px` for `xs`/`sm`).
- **Primary (`default`):** `Deep Spruce` fill with `Spruce Foreground` ink, `10px` horizontal padding (`8px` on `xs`). Hover softens to `80%` primary opacity.
- **Outline:** `Archival Ivory` fill (`input/30` in dark mode) with `1px` `Hairline Rule` border and `Charcoal Ink` label. Hover fills with `Warm Paper` (`--muted`). Used for utility bar `Theme`, `Settings`, saved `Watchlist`, and `Retry` controls.
- **Secondary / Ghost / Destructive / Link:** `Secondary` fills with `Warm Paper` darkening 5% toward ink on hover; `Ghost` stays transparent until `Warm Paper` hover; `Destructive` uses a `10%` crimson wash (`20%` in dark mode) with `Auction Crimson` ink; `Link` renders underlined `Deep Spruce` text.
- **Hover / Focus / Active:** `150ms` transitions, `3px` `ring-ring/50` focus ring (crimson ring on destructive/invalid), `1px` downward press nudge (`translateY(1px)`), and `50%` opacity when disabled.

### Chips
Compact pill `Badge` primitives (`20px` height, `2px 8px` padding, `12px` Medium `tabular-nums`, `12px` inline icons) communicating fixed state semantics.
- **Style:** `1px` hairline-bordered pill (`--radius-4xl`).
- **Variants:** `success` (Spruce Wash / Spruce Border / Spruce Ink for `OPEN`, `Top Client`, `Repeat Context`), `warning` (Ochre Wash / Ochre Border / Ochre Ink for `Public Job View`, job restrictions), `destructive` (Crimson Wash / Crimson Border / Auction Crimson for `FILLED`), `neutral` (Warm Paper / Hairline Rule / Slate Graphite for snapshot mode, disclosure counts, qualification summaries, skill chips), and `outline` (transparent with Hairline Rule for `Rate Comparison`).

### Cards / Containers
- **Popup Data Bands:** Full-bleed (`0px` radius), `Crisp Band White` (`--card`) surface bounded by `1px` `border-b border-border`, zero shadow, `16px` horizontal padding, and an optional `Warm Paper` (`--muted`) `8px 16px` header bar.
- **Options `Card`:** `Crisp Band White` (`--card`) container with `11.2px` (`--radius-xl`) corners, `1px` inset ring (`ring-foreground/10`), zero shadow, and `16px` (`--card-spacing`, `12px` on `size="sm"`) internal spacing.

### Inputs / Fields
- **Style:** `32px` height (`min-h-16` on `Textarea`), `8px` (`--radius-lg`) corners, `1px` `Hairline Rule` (`--input`) border, transparent fill (`input/30` in dark mode), `4px 10px` padding (`8px 10px` on `Textarea`), `Slate Graphite` placeholder ink.
- **Focus:** `Deep Spruce` border shift with `3px` `ring-ring/50` focus halo and `Deep Spruce` text caret.
- **Error / Disabled:** `aria-invalid` switches border and focus ring to `Auction Crimson`; disabled dims to `50%` opacity on `input/50` fill.

### Navigation
- **Popup Top Utility Bar (`TopNav`):** Sticky-feeling top header band on `Warm Paper` (`--muted`) with `1px` bottom `Hairline Rule`, `8px 16px` padding. Left anchors an `8px` `Deep Spruce` brand dot beside `12px` Bold `Upwork Tools`. Right clusters `xs` (`24px` height) `Save`/`Saved` watchlist toggle, 3-state `Theme` cycle button (`Dark` spruce moon / `Light` ochre sun / `System` slate monitor), and `Settings` button.
- **Options Section Nav (`SettingsNav`):** Sticky top anchor bar linking `#profile`, `#portfolio`, `#watchlist`, and `#data` with `8px` rounded links (`12px`–`14px` Medium `Slate Graphite`, shifting to `Warm Paper` background and `Charcoal Ink` on hover).

### Condition Notice Strip
Full-bleed `Alert` (`variant="warning" appearance="band"`) rendered only when job warnings or client restrictions exist.
- **Style:** `Ochre Wash Surface`, `0px` corners, `1px` bottom `Ochre Hairline Border`, `10px 16px` padding, `16px` ochre warning triangle aligned in a 2-column grid with `Important Notice` title, bulleted `12px` Medium warning items (`6px` ochre dots), and inline `warning` requirement badges.

### Exact Proposals Band
The primary above-the-fold hero band (`ExactProposalsCard`).
- **Structure:** `Crisp Band White` full-bleed band (`14px 16px` padding, `1px` bottom border). Top row pairs `Exact Proposals` (`12px` SemiBold muted) with snapshot provenance badge (`Authenticated` or `Public snapshot` with `12px` lock icon). Main row places the `36px` ExtraBold `tabular-nums` count left and right-aligned `Interview Rate` (`16px` Bold `Deep Spruce`) right. Beneath a `1px` top hairline sits a 3-column hairline-divided strip (`Interviews`, `Hired`, `Positions`, `14px` Bold `tabular-nums`), followed by an optional `Client active` relative timestamp footer.

### Interactive Proposal Progression Chart
Keyboard- and pointer-accessible SVG progression sparkline inside the `Applicant History` band (`ApplicantHistoryChart`).
- **Geometry:** `320×104` viewBox with `14px` padding, `1px` `Hairline Rule` baseline, `2.25px` rounded `Deep Spruce` stroke (`vector-effect: non-scaling-stroke`), vertical `Deep Spruce` area wash (`18%` to `0%` opacity), and interactive circular capture nodes (`20px` invisible hit target, `3px` hollow white/spruce dots expanding to `4px` filled spruce dot with `6.5px` `35%` spruce halo on selection). Supports hover, tap, and `ArrowLeft` / `ArrowRight` / `Home` / `End` / `Enter` / `Space` navigation updating a live `role="status"` readout line.

### Native Disclosures
Expandable `<details>` bands (`QualificationDetails`, `PortfolioMatches`, `SimilarOpportunities`, `HistoryDetails`) with zero JavaScript state overhead.
- **Style:** Full-bleed `border-b border-border`, `Warm Paper` `<summary>` (`10px 14px` padding, `12px` SemiBold) with right-aligned neutral count badge and `14px` chevron rotating `180deg` over `200ms`. Expanding reveals a `1px` divider and `Crisp Band White` list with `1px` row hairlines (`divide-y divide-border`).

## Do's and Don'ts

### Do:
- **Do** keep every popup section full-bleed (`0px` radius, `1px` bottom `Hairline Rule`) and alternate paper tones (`Archival Ivory`, `Crisp Band White`, `Warm Paper`) to separate bands.
- **Do** apply `tabular-nums` to every numeric metric, currency amount, percentage, rating, and timestamp so columns align cleanly without jitter.
- **Do** preserve one-to-one state hue semantics: `Deep Spruce` for verified provenance and primary actions, `Warm Ochre` for notices and warnings, and `Auction Crimson` for filled, unmatched, or error states.
- **Do** render unavailable or missing upstream fields (`Not available`, `Not provided`) in regular-weight `Slate Graphite` (`--muted-foreground`) while keeping valid zeroes as literal `0`.
- **Do** use native `<details>` disclosures and semantic button/live-region markup (`role="status"`, `aria-live="polite"`) for expandable history and interactive chart readouts.
- **Do** express all color tokens canonically in OKLCH inside `src/entrypoints/popup/style.css` with paired light (`:root`) and dark (`.dark`) definitions.

### Don't:
- **Don't** add drop shadows, nested inset cards, marketing gradients, or glassmorphic blur inside the 390px popup surface.
- **Don't** drop popup copy or labels below `12px` (`0.75rem`) or introduce uppercase micro-kicker eyebrows above section titles.
- **Don't** invent AI scores, win probabilities, good/bad client verdicts, or apply/skip recommendations—display only factual metrics and explicitly derived rates.
- **Don't** load remote web fonts or external assets that violate the local-first, zero-network-request extension boundary.
- **Don't** introduce pulsing animations (such as `animate-ping` status dots) or unrequested decorative motion onto new surfaces.
