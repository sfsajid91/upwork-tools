# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.6.0] - 2026-12-03

### Added
- **Lucide Animated Icons**: Added 24 Motion-powered `lucide-animated` icons across Settings and Popup entrypoints wrapped in `<MotionConfig reducedMotion="user">`.
- **Extended shadcn UI Primitives**: Added `Field`, `InputGroup`, `Item`, and `Empty` primitives plus flat `ledger` surface variants and `AlertDialog` confirmation for destructive portfolio entry removal.
- **Design System Documentation**: Documented the Auction Lot Report visual system and OKLCH token palette in `DESIGN.md`.

### Changed
- **Auction Lot Report Popup Redesign**: Rebuilt the 390px popup interface with an edge-to-edge hairline-divided layout, warm archival light/dark OKLCH semantic tokens, and shadcn UI primitives.
- **Settings Page Ledger Redesign**: Replaced nested dashboard cards, overview stat tiles, sparkles, and pulsing status dots with flat hairline-ruled shadcn ledger sections, docked single-row section navigation with live tabular counts, inline field validation, and filtered skill suggestions.
- **Interactive Proposal Progression Chart**: Added hover, tap, and keyboard navigation (`Left`/`Right`, `Enter`/`Space`) across capture points with a live readout showing capture timestamp, exact proposal count, and delta.
- **Hourly Budget Display**: Formatted hourly job budgets (`$min–$max/hr`, `$min+/hr`, `Up to $max/hr`) alongside fixed budgets in the popup footer and `/hr` units on hourly watchlist entries.
- **Build Dependency Hygiene**: Moved the build-time-only `shadcn` package from `dependencies` to `devDependencies`.

### Fixed
- **Popup Hiring Evidence & Labeling**: Distinguished hiring counts on open listings (`1 hire for 1 listed position`) from explicitly filled listings, and labeled interview counts and derived ratios explicitly (`Interview invites`, `Invites ÷ proposals`).
- **Narrow Viewport, 200% Zoom & Target Floor**: Fixed popup and settings reflow at 320px–375px and 200% browser zoom with full wrapping job titles, zero horizontal overflow, item-specific `aria-label`s, and all interactive controls meeting the 24×24px minimum target floor.
- **Storage Read Recovery & Focus Preservation**: Replaced false empty states on failed settings storage reads with a page-level recovery alert (`Try again`), moved focus directly to `#portfolio-title` on **Add entry** / **Edit**, and preserved keyboard focus during popup watchlist mutations and tab rechecks.
- **Reduced Motion & Dark-Mode Boot Flash**: Guarded skeleton pulse, badge/button transitions, tooltip/dialog animations, and animated icons with reduced-motion support; eliminated dark-mode boot flash via synchronous `localStorage` theme cache applied before React mounts.
- **Duplicate Rating Star**: Removed the redundant literal `★` character next to the star icon in client hiring history rows.

### Performance
- **Interceptor Context Short-Circuit**: Gated `JSON.parse` and `Response.prototype.text` inspection by supported page context and URL checks before scanning response payloads.
- **Indexed IndexedDB Retention**: Switched snapshot retention pruning to the `capturedAt` index cursor, scoped per-job 100-snapshot capping to the affected `jobId`, and removed full-store scans on `latestCaptures` writes.
- **Parallel Startup & History Reads**: Parallelized background history, session, and application reads alongside popup profile, portfolio, and tab reads while throttling retention sweeps so popup opens remain fast.

## [0.5.0] - 2026-09-30

### Changed
- **shadcn UI Foundation**: Added shadcn UI primitives (`Alert`, `AlertDialog`, `Badge`, `Button`, `Card`, `Input`, `Label`, `Separator`, `Skeleton`, `Textarea`, `Tooltip`) with `@shadcn/lint` integration and WCAG AA semantic color tokens.
- **Options & Popup Component Polish**: Decomposed the options page and popup into modular subcomponents with live skill previews, rate presets, copyable job IDs, Lucide icons, and accessible touch targets.

## [0.4.0] - 2026-09-04

### Features
- **Interactive Applicant History Chart**: Added a native, zero-dependency SVG sparkline and area gradient chart visualizing proposal count progression across historical job captures.
- **User-Friendly Metrics**: Replaced cryptic internal labels with clear, actionable insights:
  - **Since last check** (`+X`)
  - **Total growth** (`+X`)
  - **Proposals/hour** velocity
  - **Elapsed tracking horizon** (`N captures · X min/hrs`)
- **Capture Details & Microcopy**: Individual capture points provide rich hover details (exact timestamp, proposals, and delta), with starting and latest counts highlighted directly on the chart.
- **Responsive & Accessible Visual Design**: Clean single-card visual layout following UI/UX Pro Max standards, WCAG AA contrast compliance, and full light/dark mode support.

## [0.2.0] - 2026-09-03

### Highlights
- Initial release of Upwork Tools local job intelligence extension for Chrome and Chromium-based browsers.

### Features
- **Real-Time Client Insights**: Calculates true hire rate, total spend, client rating, historical hourly rate averages, and median fixed contract amounts.
- **Deterministic Hiring Warnings**: Automatically flags critical signals such as position filled, already hired, already applied, and interview progress.
- **Proposal Velocity & Unmasking**: Unmasks exact applicant counts directly from authenticated GraphQL responses and calculates real-time application velocity (`proposals/hour`).
- **Personal Skill & Portfolio Matching**: Matches job ontology skills against locally stored skills and portfolio tags with custom ranking.
- **Application Funnel Tracking**: Tracks application lifecycle milestones (`Viewed` → `Applied` → `Interview` → `Hired`) with conversion rates.
- **Offline Watchlist & Profile Settings**: Save jobs locally across sessions, set target hourly rate, and manage offline data.
- **Theme Support**: Seamless theme engine supporting System, Dark, and Light themes.

### Architecture
- **100% Local-First**: Zero telemetry, zero tracking, and zero duplicate network requests via `document_start` observer.
- **Modern Stack**: Built on WXT, Manifest V3, React 19, TypeScript 5.9, Tailwind CSS v4, and Bun.
- **Comprehensive Testing**: 176 automated unit and integration tests covering parser boundary validation, derived metrics, warning precedence, and database retention.
