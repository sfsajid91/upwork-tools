# Dr. Unslopovich’s treatment

**Verdict:** The brief now reports hiring evidence without declaring the listing closed, and the toolbar no longer disappears off the right edge at 200% zoom.

**Stack and scope:** WXT Manifest V3, React, TypeScript, Tailwind CSS, desktop Chromium. Approved full treatment of first-run recovery and the returning-user job brief. No dependencies, palette, typography, toolbar order, capture rules, storage behavior, or metric formulas changed.

**Score: 19/24 — Outpatient** (before: 13/24). Task path 2 → 3 · Truth 1 → 3 · Native fit 3 → 3 · States 2 → 3 · Access 1 → 3 · Specificity 4 → 4. Client evidence is still below the first viewport; the popup cannot distinguish failed background reads that are already returned as `null` from a missing capture.

**Performance:** Not profiled. No speed claims.

## Before and after

![Built Chromium action popup before (left) and after (right), using the same synthetic job](2026-12-03-1745-popup-before-after.png)

- **Job brief:** An open listing reports “1 hire for 1 listed position”; explicitly filled listings still say “Position already filled.” “Interview invites” names the observed count; “Invites ÷ proposals” names the unchanged formula. The full job title wraps, and controls remain in the same order with no horizontal scroll at 320 CSS px or 200% extension-tab zoom.
- **Client evidence:** Your Application Outcomes starts collapsed, with the same rows available on demand. Under the same three-capture fixture, the Client Track Record heading moved from y≈1,026 to y=911 in a 510 px native viewport.
- **First run:** A known non-job tab gets a specific explanation. A missing capture gets one instruction and a “Check this tab again” action. A malformed or rejected reply uses the read-error state. The recheck keeps keyboard focus when still empty.
- **Watchlist and motion:** Save and Remove preserve focus through the pending write. Loading pulse, chevron transitions, and button color transitions respect reduced motion.

## Treatment self-check

1. **Cover the logo:** Exact Proposals, the listing condition, and payment provenance identify an Upwork job brief without the wordmark.
2. **Neighbor test:** This brief reports the observed invites and their denominator rather than giving an opaque competition score.
3. **Containers:** Removed the empty-state icon well and repeated instructions band; no inset cards added.
4. **Colors:** Kept the original status colors, backgrounds, and foregrounds.
5. **Dots and badges:** The toolbar dot is a decorative brand mark, not a status indicator; notices use native list markers and text, and badges carry explicit labels.
6. **Task:** Watchlist Save still comes first in the toolbar and retained keyboard focus after both Save and Remove.
7. **Detectors:** Unslop scanned 12 changed UI files and flagged only the existing toolbar brand dot. Impeccable reported the existing shared small-button `0.8rem` type-ramp advisory. Neither was changed as part of this treatment.
8. **Fresh look:** Reviewed native light/dark and narrow/zoom captures directly; no separate fresh-context reviewer ran.
9. **Not checked:** Live Upwork account, native action-popup zoom, full assistive-technology and contrast audit, forced storage failure, and performance. An existing background response that maps failures to `null` was intentionally left unchanged.

## Verification

- `bun run compile`, `bun run lint`, `bun run format:check`, and `bun run build` passed. Targeted Popup and Options tests: 24 passed.
- Isolated Chromium 158, actual built extension: synthetic upstream capture; non-job and no-capture states; keyboard Retry, Save, Remove, chart, and Application Outcomes. Checked light/dark at 320, 375, 768, 1280, and 1920 CSS px and actual 200% extension-tab zoom. Selected text/control contrast ranges were 6.18:1–16.65:1 in light and 6.76:1–16.98:1 in dark.
- `graphify update .` completed.

No standing chart exists; `chart` can record brand and accepted exceptions for later visits.
