# Graph Report - upwork-tools  (2026-12-03)

## Corpus Check
- 150 files · ~82,851 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .lock 1)

## Summary
- 1399 nodes · 3256 edges · 90 communities (79 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ca99119b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- protocol.test.ts
- interceptor.test.ts
- SettingsContent.tsx
- JobInsights
- item.tsx
- interceptor.ts
- Components
- FakeObjectStore
- popup/App.tsx
- with
- database.ts
- theme.ts
- options/App.tsx
- database.test.ts
- storage-degradation.test.ts
- SettingsIcons.tsx
- react
- background-history.ts
- motion
- PortfolioComponents.tsx
- background.ts
- Strict Clean Code & Engineering Guidelines
- utils.ts
- Dr. Unslopovich’s diagnosis
- src_lib_utils_cn
- portfolio.ts
- SettingsCard
- watchlist.ts
- clock.tsx
- installStorage
- Dr. Unslopovich’s treatment
- Surface brief: Upwork Tools popup
- PopupComponents.tsx
- StorageArea
- package.json
- isJobHistoryResponse
- For Developers & Contributors
- delete.tsx
- map-pin.tsx
- moon.tsx
- user.tsx
- Capture lifecycle
- pay-profile.ts
- bookmark.tsx
- Key Features
- insights.ts
- check.tsx
- chevron-down.tsx
- copy.tsx
- external-link.tsx
- radio.tsx
- shield-check.tsx
- square-pen.tsx
- sun.tsx
- sun-moon.tsx
- x.tsx
- circle-check.tsx
- plus.tsx
- Storage model
- logger.ts
- Dr. Unslopovich’s treatment
- settings.ts
- Repository Guidelines
- database.test-support.ts
- vcs
- background.test-support.ts
- source
- storage.ts
- rules
- biome.json
- mock
- formatter
- Upwork Tools
- nextGetGate
- nextRemoveGate
- Product
- formatter
- Repository Guidelines
- nextSetGate
- resolveBadgeTextApplied
- Architecture
- watchlist.test.ts
- Changelog
- correctness
- compilerOptions
- Matchers
- components.json
- .oxlintrc.json
- applicant-metrics.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 48 edges
2. `JobInsights` - 37 edges
3. `WatchlistSection()` - 30 edges
4. `SettingsContent()` - 29 edges
5. `normalizeJobId()` - 29 edges
6. `AvailableState()` - 28 edges
7. `motion` - 28 edges
8. `runTransaction()` - 27 edges
9. `Button()` - 26 edges
10. `isJobInsights()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Architecture & Data Flow` --references--> `JobInsights`  [INFERRED]
  AGENTS.md → src/lib/insights.ts
- `Architecture & Data Flow` --references--> `JobInsights`  [INFERRED]
  CLAUDE.md → src/lib/insights.ts
- `2. Normalize the payload` --references--> `JobInsights`  [INFERRED]
  docs/architecture.md → src/lib/insights.ts
- `Session storage` --references--> `JobInsights`  [INFERRED]
  docs/architecture.md → src/lib/insights.ts
- `How It Works` --references--> `JobInsights`  [INFERRED]
  README.md → src/lib/insights.ts

## Import Cycles
- 2-file cycle: `src/entrypoints/options/App.tsx -> src/entrypoints/options/SettingsContent.tsx -> src/entrypoints/options/App.tsx`
- 2-file cycle: `src/lib/insights-validation.ts -> src/lib/insights.ts -> src/lib/insights-validation.ts`
- 3-file cycle: `src/entrypoints/options/App.tsx -> src/entrypoints/options/SettingsContent.tsx -> src/entrypoints/options/PortfolioComponents.tsx -> src/entrypoints/options/App.tsx`
- 3-file cycle: `src/entrypoints/options/App.tsx -> src/entrypoints/options/SettingsContent.tsx -> src/entrypoints/options/ProfileSection.tsx -> src/entrypoints/options/App.tsx`

## Communities (90 total, 11 thin omitted)

### Community 0 - "protocol.test.ts"
Cohesion: 0.12
Nodes (25): ContentWindow, main(), PendingReplay, ReplayTimer, ViewerMode, ClientPayProfile, isOptionalReplay(), isPageEvent() (+17 more)

### Community 1 - "interceptor.test.ts"
Cohesion: 0.13
Nodes (10): events, fakeWindow, fetchBody, globals, messageListeners, nativeJsonParseDescriptor, nativeResponseJsonDescriptor, nativeResponseTextDescriptor (+2 more)

### Community 2 - "SettingsContent.tsx"
Cohesion: 0.14
Nodes (28): AlertAction(), AlertDescription(), buttonVariants, Empty(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants (+20 more)

### Community 3 - "JobInsights"
Cohesion: 0.43
Nodes (7): 4. Naming Conventions & Expressiveness, 4. Naming Conventions & Expressiveness, BackgroundHistoryDependencies, JobInsights, ClientPayProfileInput, PageEvent, RuntimeMessage

### Community 4 - "item.tsx"
Cohesion: 0.13
Nodes (15): dependencies, @base-ui/react@^1.8.0, class-variance-authority@^0.7.1, cn@^0.4.0, motion@^14.14.0, react@^19.2.4, @base-ui/react, class-variance-authority (+7 more)

### Community 5 - "interceptor.ts"
Cohesion: 0.16
Nodes (23): main(), defendInspectionHook(), emitInsights(), inspectPayload(), installFetchAndResponseHooks(), inspectResponse(), wrapFetch(), wrapped() (+15 more)

### Community 6 - "Components"
Cohesion: 0.06
Nodes (30): Buttons, Cards / Containers, Chips, Colors, Components, Condition Notice Strip, Design System: Upwork Tools, Do: (+22 more)

### Community 7 - "FakeObjectStore"
Cohesion: 0.10
Nodes (7): FakeDatabase, FakeIndex, makeCursor(), FakeIndexedDB, FakeObjectStore, FakeRequest, FakeTransaction

### Community 8 - "popup/App.tsx"
Cohesion: 0.07
Nodes (38): App(), buildPopupPersonalization(), EMPTY_COPY, EMPTY_PERSONALIZATION, mergePopupReadResult(), normalizedJobId(), PopupReadDependencies, readPersonalizationSources() (+30 more)

### Community 9 - "with"
Cohesion: 0.09
Nodes (21): runs-on, steps, jobs, build-and-release, name, on, push, workflow_dispatch (+13 more)

### Community 10 - "database.ts"
Cohesion: 0.16
Nodes (24): ALL_STORES, appendJobSnapshotIfChanged(), collectJobSnapshotEntries(), configureDatabaseSchema(), createStore(), createUpperBoundKeyRange(), DATABASE_NAME, DATABASE_STORES (+16 more)

### Community 11 - "theme.ts"
Cohesion: 0.15
Nodes (17): react-dom@^19.2.4, react-dom, root, root, getCachedTheme(), getLegacyTheme(), applyInitialTheme(), applyThemeClass() (+9 more)

### Community 12 - "options/App.tsx"
Cohesion: 0.14
Nodes (21): adjustEditingIndex(), draftFromEntry(), EMPTY_DRAFT, focusInputElement(), isHttpPortfolioUrl(), isSettingsPortfolioEntry(), isSettingsProfile(), LocalStorageArea (+13 more)

### Community 13 - "database.test.ts"
Cohesion: 0.18
Nodes (12): day, FakeIndexedDB, fakeIndexedDB, FakeRequest, isKeyRange(), isValidIndexKey(), KeyRangeLike, latestInsights (+4 more)

### Community 14 - "storage-degradation.test.ts"
Cohesion: 0.10
Nodes (22): clearAllLocalData(), clearHistory(), clearStores(), requestResult(), getApplication(), getJob(), getWatchlist(), hasJobId() (+14 more)

### Community 15 - "SettingsIcons.tsx"
Cohesion: 0.18
Nodes (21): BadgeAlertIcon, BriefcaseBusinessIcon, DatabaseBackupIcon, RotateCCWIcon, SunMoonIcon, Tooltip(), TooltipContent(), TooltipTrigger() (+13 more)

### Community 16 - "react"
Cohesion: 0.13
Nodes (27): cn, react, Field(), FieldDescription(), FieldError(), FieldGroup(), FieldLabel(), fieldVariants (+19 more)

### Community 17 - "background-history.ts"
Cohesion: 0.18
Nodes (12): BackgroundHistoryState, createJobHistoryReader(), RETENTION_SWEEP_INTERVAL_MS, indexedDb(), openDatabase(), openDatabaseOnce(), listApplications(), listJobSnapshots() (+4 more)

### Community 18 - "motion"
Cohesion: 0.25
Nodes (6): motion, LockIcon, LockIconHandle, LockIconProps, RotateCCWIconHandle, RotateCCWIconProps

### Community 19 - "PortfolioComponents.tsx"
Cohesion: 0.37
Nodes (16): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay() (+8 more)

### Community 20 - "background.ts"
Cohesion: 0.17
Nodes (25): advanceTabGeneration(), currentTabJobId(), enqueueTabMutation(), getTabState(), isJobDetailsPage(), isValidCaptureMetadata(), metadataKey(), persistJobInsights() (+17 more)

### Community 21 - "Strict Clean Code & Engineering Guidelines"
Cohesion: 0.20
Nodes (10): 10. Testing & Verification Rigor, 1. File & Module Size Limits (Strict Rule), 2. SOLID Design Principles, 3. Core Software Principles: KISS, YAGNI, and DRY, 5. Functions & Control Flow, 6. Strict TypeScript & Type Safety, 7. Error Handling & Defensive Boundaries, 8. UI & Component Architecture (React & Tailwind) (+2 more)

### Community 22 - "utils.ts"
Cohesion: 0.22
Nodes (6): BadgeAlertIconHandle, BadgeAlertIconProps, ICON_VARIANTS, BriefcaseBusinessIconHandle, BriefcaseBusinessIconProps, SWAY_VARIANTS

### Community 23 - "Dr. Unslopovich’s diagnosis"
Cohesion: 0.29
Nodes (6): Critical, Dr. Unslopovich’s diagnosis, Minor, Not checked, Noticeable, Worth keeping

### Community 24 - "src_lib_utils_cn"
Cohesion: 0.25
Nodes (5): DatabaseBackupIconHandle, DatabaseBackupIconProps, SettingsIcon, SettingsIconHandle, SettingsIconProps

### Community 25 - "portfolio.ts"
Cohesion: 0.13
Nodes (26): SettingsApp(), cancelPortfolioEdit(), clearLocalData(), clearPortfolioDraft(), deletePortfolioEntry(), savePortfolioEntry(), startNewPortfolioEntry(), createPortfolio() (+18 more)

### Community 26 - "SettingsCard"
Cohesion: 0.31
Nodes (7): Card(), CardAction(), CardContent(), CardDescription(), CardHeader(), cardVariants, SettingsCard()

### Community 27 - "watchlist.ts"
Cohesion: 0.19
Nodes (19): removeWatchlistJob(), runTransaction(), isJobInsights(), bookmark, bookmarkJob(), Capture, captureRecord(), clearWatchlist() (+11 more)

### Community 28 - "clock.tsx"
Cohesion: 0.25
Nodes (7): ClockIcon, ClockIconHandle, ClockIconProps, HAND_TRANSITION, HAND_VARIANTS, MINUTE_HAND_TRANSITION, MINUTE_HAND_VARIANTS

### Community 30 - "Dr. Unslopovich’s treatment"
Cohesion: 0.40
Nodes (4): Before and after, Dr. Unslopovich’s treatment, Treatment self-check, Verification

### Community 32 - "PopupComponents.tsx"
Cohesion: 0.06
Nodes (85): CircleCheckIcon, Alert(), AlertTitle(), alertVariants, Badge(), badgeVariants, Skeleton(), ApplicantHistoryChart() (+77 more)

### Community 34 - "package.json"
Cohesion: 0.05
Nodes (47): lucide-react@^1.48.0, tw-animate-css@^1.4.0, description, devDependencies, @biomejs/biome@^2.5.10, oxlint@^1.86.0, shadcn@^4.21.0, @shadcn/lint@^0.2.0 (+39 more)

### Community 35 - "isJobHistoryResponse"
Cohesion: 0.38
Nodes (5): isClientPayProfile(), isConversionStats(), isJobHistoryCapture(), isJobHistoryResponse(), isNullableFiniteNumber()

### Community 36 - "For Developers & Contributors"
Cohesion: 0.33
Nodes (6): For Developers & Contributors, 🚀 For Freelancers & Users (No Coding Required), Installation & Quick Start, Prerequisites, Production Builds, Setup & Development

### Community 37 - "delete.tsx"
Cohesion: 0.33
Nodes (5): DeleteIcon, DeleteIconHandle, DeleteIconProps, LID_VARIANTS, SPRING_TRANSITION

### Community 38 - "map-pin.tsx"
Cohesion: 0.33
Nodes (5): CIRCLE_VARIANTS, MapPinIcon, MapPinIconHandle, MapPinIconProps, SVG_VARIANTS

### Community 39 - "moon.tsx"
Cohesion: 0.33
Nodes (5): MoonIcon, MoonIconHandle, MoonIconProps, SVG_TRANSITION, SVG_VARIANTS

### Community 41 - "user.tsx"
Cohesion: 0.33
Nodes (5): CIRCLE_VARIANT, PATH_VARIANT, UserIcon, UserIconHandle, UserIconProps

### Community 42 - "Capture lifecycle"
Cohesion: 0.40
Nodes (5): 1. Observe an existing response, 2. Normalize the payload, 3. Cross the page boundary, 4. Persist and isolate by tab, Capture lifecycle

### Community 43 - "pay-profile.ts"
Cohesion: 0.31
Nodes (10): ClientHistoryEntry, averageRecentFixedPayment(), deriveClientPayProfile(), fixedPayments(), HistoricalHourlyRateRecord, medianRecentFixedPayment(), PayProfileHistoryEntry, positiveFinite() (+2 more)

### Community 44 - "bookmark.tsx"
Cohesion: 0.40
Nodes (4): BOOKMARK_VARIANTS, BookmarkIcon, BookmarkIconHandle, BookmarkIconProps

### Community 45 - "Key Features"
Cohesion: 0.40
Nodes (5): 1. 🎯 Competition Intelligence, 2. 🔍 Client Quality & Payment Reality, 3. ⚖️ Your Fit & Qualification Audit, 4. ⚡ Local Power-User Workflow, Key Features

### Community 46 - "insights.ts"
Cohesion: 0.05
Nodes (66): deriveHiringWarnings(), hasHistoryAfterIdentityFilter(), HiringApplicationState, HiringHistoryEntry, HiringWarningLabel, HiringWarnings, HiringWarningsInput, validCount() (+58 more)

### Community 47 - "check.tsx"
Cohesion: 0.40
Nodes (4): CheckIcon, CheckIconHandle, CheckIconProps, PATH_VARIANTS

### Community 48 - "chevron-down.tsx"
Cohesion: 0.40
Nodes (4): ChevronDownIcon, ChevronDownIconHandle, ChevronDownIconProps, DEFAULT_TRANSITION

### Community 49 - "copy.tsx"
Cohesion: 0.40
Nodes (4): CopyIcon, CopyIconHandle, CopyIconProps, DEFAULT_TRANSITION

### Community 50 - "external-link.tsx"
Cohesion: 0.40
Nodes (4): ARROW_VARIANTS, ExternalLinkIcon, ExternalLinkIconHandle, ExternalLinkIconProps

### Community 51 - "radio.tsx"
Cohesion: 0.40
Nodes (4): RadioIcon, RadioIconHandle, RadioIconProps, VARIANTS

### Community 52 - "shield-check.tsx"
Cohesion: 0.40
Nodes (4): PATH_VARIANTS, ShieldCheckIcon, ShieldCheckIconHandle, ShieldCheckIconProps

### Community 53 - "square-pen.tsx"
Cohesion: 0.40
Nodes (4): PEN_VARIANTS, SquarePenIcon, SquarePenIconHandle, SquarePenIconProps

### Community 54 - "sun.tsx"
Cohesion: 0.40
Nodes (4): PATH_VARIANTS, SunIcon, SunIconHandle, SunIconProps

### Community 55 - "sun-moon.tsx"
Cohesion: 0.40
Nodes (4): MOON_VARIANTS, SUN_VARIANTS, SunMoonIconHandle, SunMoonIconProps

### Community 56 - "x.tsx"
Cohesion: 0.40
Nodes (4): PATH_VARIANTS, XIcon, XIconHandle, XIconProps

### Community 57 - "circle-check.tsx"
Cohesion: 0.50
Nodes (3): CircleCheckIconHandle, CircleCheckIconProps, PATH_VARIANTS

### Community 58 - "plus.tsx"
Cohesion: 0.50
Nodes (3): PlusIcon, PlusIconHandle, PlusIconProps

### Community 59 - "Storage model"
Cohesion: 0.50
Nodes (4): IndexedDB, Local settings, Session storage, Storage model

### Community 61 - "Dr. Unslopovich’s treatment"
Cohesion: 0.50
Nodes (3): Dr. Unslopovich’s treatment, Treatment self-check, Verification

### Community 69 - "settings.ts"
Cohesion: 0.15
Nodes (30): PersonalizationSources, enqueueThemeOperation(), ExtensionApi, getPortfolio(), getStorageArea(), getUiSettings(), getUserProfile(), initializeTheme() (+22 more)

### Community 81 - "Repository Guidelines"
Cohesion: 0.17
Nodes (11): Architecture & Data Flow, Code Conventions & Common Patterns, Development Commands, graphify, Important Files, Key Directories, Maintaining this file, Project Overview (+3 more)

### Community 89 - "database.test-support.ts"
Cohesion: 0.12
Nodes (6): createCursorRequest(), makeCursor(), FakeDatabase, FakeIndex, FakeObjectStore, FakeTransaction

### Community 99 - "vcs"
Cohesion: 0.40
Nodes (5): vcs, clientKind, defaultBranch, enabled, useIgnoreFile

### Community 100 - "background.test-support.ts"
Cohesion: 0.11
Nodes (24): badgeBackgroundCalls, badgeTextCalls, Deferred, deferred(), fakeBrowser, insights, listener, pendingStorageOperations (+16 more)

### Community 103 - "source"
Cohesion: 0.50
Nodes (4): source, assist, actions, organizeImports

### Community 110 - "storage.ts"
Cohesion: 0.05
Nodes (49): aggregateConversionStats(), ConversionStats, compareSnapshots(), getJobSnapshotSummary, JobSnapshotSummary, listValidJobSnapshots, queryJobSnapshots(), summarizeJobSnapshots() (+41 more)

### Community 115 - "rules"
Cohesion: 0.15
Nodes (13): noBannedTypes, noForEach, linter, enabled, rules, complexity, preset, style (+5 more)

### Community 120 - "biome.json"
Cohesion: 0.18
Nodes (10): css, parser, files, ignoreUnknown, includes, maxSize, parser, allowComments (+2 more)

### Community 122 - "formatter"
Cohesion: 0.18
Nodes (11): arrowParentheses, bracketSameLine, jsxQuoteStyle, quoteProperties, quoteStyle, semicolons, trailingCommas, javascript (+3 more)

### Community 126 - "Upwork Tools"
Cohesion: 0.20
Nodes (10): Upwork Tools Product Definition, Contributing, Development & Testing, How It Works, License, Privacy & Security First, Project Directory Structure, Technical Specifications & Details (+2 more)

### Community 137 - "Product"
Cohesion: 0.15
Nodes (12): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Local data boundary, Operating Context, Platform, Positioning, Product (+4 more)

### Community 141 - "formatter"
Cohesion: 0.22
Nodes (9): formatter, attributePosition, bracketSpacing, enabled, formatWithErrors, indentStyle, indentWidth, lineEnding (+1 more)

### Community 142 - "Repository Guidelines"
Cohesion: 0.09
Nodes (21): 10. Testing & Verification Rigor, 1. File & Module Size Limits (Strict Rule), 2. SOLID Design Principles, 3. Core Software Principles: KISS, YAGNI, and DRY, 5. Functions & Control Flow, 6. Strict TypeScript & Type Safety, 7. Error Handling & Defensive Boundaries, 8. UI & Component Architecture (React & Tailwind) (+13 more)

### Community 154 - "Architecture"
Cohesion: 0.22
Nodes (7): Architecture, Extension contexts, Failure and security boundaries, Popup read flow, Runtime topology, Settings flow, Verification map

### Community 156 - "watchlist.test.ts"
Cohesion: 0.10
Nodes (11): JobRecord, FakeDatabase, FakeIndexedDB, fakeIndexedDB, FakeObjectStore, FakeRequest, FakeTransaction, RequestHandler (+3 more)

### Community 159 - "Changelog"
Cohesion: 0.14
Nodes (13): [0.2.0] - 2026-09-03, [0.4.0] - 2026-09-04, [0.5.0] - 2026-09-30, [0.6.0] - 2026-12-03, Architecture, Changed, Changed, Changelog (+5 more)

### Community 160 - "correctness"
Cohesion: 0.33
Nodes (6): noUnusedImports, noUnusedVariables, useExhaustiveDependencies, fix, level, correctness

### Community 161 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, baseUrl, jsx, paths, extends

### Community 173 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 176 - ".oxlintrc.json"
Cohesion: 0.15
Nodes (12): categories, correctness, ignorePatterns, jsPlugins, overrides, rules, shadcn/no-arbitrary-values, shadcn/no-inline-styles (+4 more)

### Community 182 - "applicant-metrics.ts"
Cohesion: 0.36
Nodes (9): ApplicantMetrics, ApplicantSnapshot, deriveApplicantMetrics(), firstSeenApplicantDelta(), hasValidOrder(), isValidCount(), latestApplicantCount(), recentApplicantDelta() (+1 more)

## Knowledge Gaps
- **9 isolated node(s):** `listener`, `removedListener`, `updatedListener`, `mock`, `nextGetGate` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 537 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `SettingsContent.tsx`, `item.tsx`, `popup/App.tsx`, `theme.ts`, `options/App.tsx`, `SettingsIcons.tsx`, `motion`, `PortfolioComponents.tsx`, `utils.ts`, `src_lib_utils_cn`, `SettingsCard`, `clock.tsx`, `PopupComponents.tsx`, `package.json`, `delete.tsx`, `map-pin.tsx`, `moon.tsx`, `user.tsx`, `bookmark.tsx`, `check.tsx`, `chevron-down.tsx`, `copy.tsx`, `external-link.tsx`, `radio.tsx`, `shield-check.tsx`, `square-pen.tsx`, `sun.tsx`, `sun-moon.tsx`, `x.tsx`, `circle-check.tsx`, `plus.tsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `JobInsights` (e.g. with `4. Naming Conventions & Expressiveness` and `Architecture & Data Flow`) actually correct?**
  _`JobInsights` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `listener`, `removedListener`, `updatedListener` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `protocol.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11612903225806452 - nodes in this community are weakly interconnected._
- **Why does `JobInsights` connect `JobInsights` to `protocol.test.ts`, `SettingsContent.tsx`, `interceptor.ts`, `popup/App.tsx`, `database.ts`, `database.test.ts`, `Repository Guidelines`, `storage-degradation.test.ts`, `background-history.ts`, `background.ts`, `watchlist.ts`, `watchlist.test.ts`, `PopupComponents.tsx`, `Capture lifecycle`, `pay-profile.ts`, `insights.ts`, `Storage model`, `Repository Guidelines`, `background.test-support.ts`, `storage.ts`, `Upwork Tools`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `interceptor.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `cn` connect `react` to `PopupComponents.tsx`, `package.json`, `SettingsContent.tsx`, `item.tsx`, `SettingsIcons.tsx`, `PortfolioComponents.tsx`, `utils.ts`, `SettingsCard`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._