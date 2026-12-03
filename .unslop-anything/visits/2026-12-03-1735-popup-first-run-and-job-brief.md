# Dr. Unslopovich’s diagnosis

**Verdict:** Not ready: the job brief calls a job open and its position filled without saying which is Upwork’s status and which is inferred.

**Stack:** WXT Manifest V3, React 19, TypeScript, Tailwind CSS 4; desktop Chromium extension.

**Reviewed:** `review`, web app with source. First-run empty popup and returning-user job brief: get a first capture, scan competition and client evidence, and inspect the chart by keyboard. Used the built extension in isolated Chrome 158 with synthetic Upwork responses delivered through its capture flow. No live account or production data used.

**Score: 13/24 — Admitted.** Task path 2 (client evidence below two intervening sections) · Truth 1 (unqualified status conflict and mislabeled invitations) · Native fit 3 (named controls, visible keyboard focus, chart arrows, native disclosures) · States 2 (explicit loading/empty/error views, but some failed reads enter empty) · Access 1 (narrow/zoom overflow and unrecoverable title truncation) · Specificity 4 (proposal-led brief and client ledger).

**Performance:** Not profiled. Static lead: `src/entrypoints/popup/App.tsx:179` awaits optional profile/portfolio reads before showing the current job brief. No latency measured.

## Critical

1. **“Open” and “Position already filled” appear with no explanation.** Reproduced with upstream `OPEN`, one position and one hire. The badge shows upstream status; the warning also fires from counts alone. Keep the upstream status and phrase the inferred case as evidence, e.g. “1 hire for 1 listed position.” Reserve “Position already filled” for an explicit filled status. `src/entrypoints/popup/AvailableState.tsx:60`, `src/entrypoints/popup/PopupComponents.tsx:46`, `src/lib/hiring-warnings.ts:53`.
2. **“Interviews” and “Interview Rate” are based on invitations, not observed interviews.** The fixture showed 4 and 10.5% from `totalInvitedToInterview` and 38 proposals. Label the count “Interview invites” and expose the ratio as “Invites ÷ proposals,” not as a probability. `src/lib/insights.ts:329`, `src/lib/insights.ts:380`, `src/entrypoints/popup/ExactProposalsCard.tsx:34`, `src/entrypoints/popup/ExactProposalsCard.tsx:44`.
3. **The popup does not reflow at narrow widths or 200% zoom.** At 320 CSS px, Settings and right-side values are clipped until horizontal scrolling. At actual 200% zoom in a 390 px extension tab, the viewport is 195 CSS px while the document still requires 390. Keep the normal popup width, but allow the content to shrink and utility controls and metric rows to wrap. Tested in an extension tab; native action-popup zoom was not established. `src/entrypoints/popup/index.html:2`, `src/entrypoints/popup/index.html:9`.
4. **Long job titles lose their ending at normal size.** The sample title occupies four lines of content but the heading displays only two, with no way to reveal the rest inside the popup. Let the heading wrap or provide a keyboard-accessible disclosure. `src/entrypoints/popup/AvailableState.tsx:117`.

## Noticeable

- **The first-run Retry path cannot explain what it just retried.** The empty screen repeats the same three steps in body and footer and asks users to reopen even though Retry already rechecks the current tab. Some background read failures also resolve to `null`, indistinguishable from no capture. Show one next action, distinguish unsupported tab, not captured, and read failure where known, and label Retry “Check this tab again.” `src/entrypoints/popup/App.tsx:149`, `src/entrypoints/popup/App.tsx:291`, `src/entrypoints/background.ts:395`, `src/entrypoints/popup/PopupStates.tsx:45`.
- **Client evidence takes two viewport heights to reach.** The Client Track Record heading began at y≈1,026 in the 510 px native popup with three captures. Applicant History and Application Outcomes precede it; the latter showed three “Not tracked” rows. Keep it in the brief, but compact or disclose app-wide outcomes to make payment verification and hire rate quicker to reach. `src/entrypoints/popup/AvailableState.tsx:166`, `src/entrypoints/popup/AvailableState.tsx:210`, `src/entrypoints/popup/PopupComponents.tsx:307`.
- **Keyboard Save works, then drops focus.** Space saved the job and the control became “Remove job from watchlist,” but focus ended on `BODY`. Keep the control focused while the write is pending and suppress duplicate activation. `src/entrypoints/popup/TopNav.tsx:79`, `src/entrypoints/popup/App.tsx:237`.

## Minor

- **Loading pulses despite reduced-motion preference in source.** The shared `Skeleton` has unconditional `animate-pulse`; add a reduced-motion override without changing the skeleton geometry. The shared button also transitions every property; limit transitions to the properties that need them. `src/components/ui/skeleton.tsx:7`, `src/components/ui/button.tsx:6`.

## Worth keeping

- The proposal count, budget, notices, and client ledger form a recognizable job brief rather than a generic dashboard. The flat ruled bands, meaning-linked colors with text labels, and lack of a speculative score suit the task.
- Chromium’s accessibility tree exposed named disclosure and chart controls. Tab reached the chart, and Arrow Left, Home, and End updated the visible capture and moved focus as expected. Unknown values are distinguished from zero in most of the brief.

## Not checked

- Performance, live authenticated Upwork data, settings/options workflows, offline and storage-failure reproduction, full screen-reader and contrast audits, and native action-popup zoom. Browser checks covered the native popup in both themes and the ready state in an extension tab at 320, 375, 768, 1280, and 1920 CSS px, plus 200% tab zoom in both themes.
- Unslop detector: 17 files, four hits, no skipped/unreadable files. The warning dots are list bullets with text; the isolated toolbar dot is decorative, not a phantom status. The generic CSS-import motion hit was traced to an actual pulse on the shared skeleton.

No application files changed. No standing chart exists; `chart` can record accepted exceptions for later visits.
