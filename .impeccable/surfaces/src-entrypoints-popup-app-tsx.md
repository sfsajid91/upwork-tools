---
version: 1
slug: "src-entrypoints-popup-app-tsx"
primary_target: "src/entrypoints/popup/App.tsx"
related_targets: ["src/entrypoints/popup/style.css","src/entrypoints/popup/AvailableState.tsx"]
---

# Surface brief: Upwork Tools popup

- **Scope:** Extension action popup (`src/entrypoints/popup/App.tsx`, 390px fixed width, light and dark themes) and shared theme tokens (`src/entrypoints/popup/style.css`).
- **Mode:** Operate.
- **Audience & task:** Independent Upwork freelancers scanning 10 to 30 job tabs to decide in seconds whether a job is worth applying to.
- **Constraints:** Local-first only, zero duplicate Upwork requests, zero Upwork DOM mutation, zero AI scores or apply/skip recommendations, factual normalized metrics and explicitly derived rates only (`PRODUCT.md`), shadcn components (`components.json`, `@base-ui/react`, Lucide icons).

## Direction contract

- **THESIS:** Treats every Upwork job as an auction lot report with an immediate Exact Proposals count, condition strip, and flush-right provenance ledger, refusing the category-default stacked dark-hero SaaS card layout.
- **OWN-WORLD:** Archival ivory light ground (`#FAF9F6`) and deep ink dark ground (`#111315`), 1px hairline ruled bands (`#E4E1D9` / `#24282E`) with zero nested cards or ghost shadows, deep spruce (`#115E46` / `#34D399`) strictly for verified provenance and primary actions, warm ochre (`#B45309` / `#F59E0B`) strictly for notices and warnings, crimson (`#BE123C` / `#FB7185`) strictly for filled/unmatched/error states, system sans with `tabular-nums` on every figure.
- **STORY:** On opening the popup, the freelancer reads job status, real budget or hourly range, any disqualifying warning, and Exact Proposals above the fold, inspects interactive proposal-growth captures by hover, tap, or keyboard, scans flush-right Client Provenance and Personal Fit rows, and saves the job to the local watchlist or opens Settings in one click.
- **FIRST VIEWPORT:** Fixed 390px width. Top utility bar (brand title, Theme toggle, Settings button, Save watchlist button). Below it, Lot Header band (status badge, budget/hourly range, title, job metadata). Condition notice strip (only when warnings or restrictions exist). Full-bleed Exact Proposals band (40px tabular count left, Interview Rate right, 3 hairline-divided sub-cells for Interviews, Hired, Positions, client last active line). Below, Proposal Progression interactive chart with live selected-capture readout, followed by hairline-ruled Client Provenance, Client Pay Profile, Your Fit & Rates, and native `<details>` disclosures for history and similar jobs.
- **FORM:** Auction Lot Report, candidate 3 of 7 grounded directions (raised by all four declined challengers: fixed one-to-one state color semantics, edge-to-edge ruled bands, flush-right tabular columns, crisp matte contrast), `seed:27720b12e15225dc`.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
