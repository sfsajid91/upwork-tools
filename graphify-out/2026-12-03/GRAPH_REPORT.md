# Graph Report - upwork-tools  (2026-12-03)

## Corpus Check
- 150 files · ~82,851 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .lock 1)

## Summary
- 1399 nodes · 3256 edges · 92 communities (79 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ca99119b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- protocol.test.ts
- interceptor.test.ts
- SettingsIcons.tsx
- JobInsights
- class-variance-authority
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
- scripts
- react
- background-history.ts
- motion
- package.json
- background.ts
- Strict Clean Code & Engineering Guidelines
- utils.ts
- Dr. Unslopovich’s diagnosis
- src_lib_utils_cn
- portfolio.ts
- clock.tsx
- watchlist.ts
- isJobInsights
- installStorage
- Dr. Unslopovich’s treatment
- Surface brief: Upwork Tools popup
- PopupComponents.tsx
- StorageArea
- devDependencies
- isJobHistoryResponse
- For Developers & Contributors
- delete.tsx
- map-pin.tsx
- moon.tsx
- user.tsx
- Capture lifecycle
- pay-profile.ts
- wxt
- Key Features
- insights.ts
- badge-alert.tsx
- bookmark.tsx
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
- Storage model
- logger.ts
- Dr. Unslopovich’s treatment
- tailwindcss@^4.3.3
- @wxt-dev/module-react@^1.1.5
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
6. `motion` - 28 edges
7. `AvailableState()` - 28 edges
8. `runTransaction()` - 27 edges
9. `Button()` - 26 edges
10. `isJobInsights()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `3. Cross the page boundary` --references--> `isJobInsights()`  [INFERRED]
  docs/architecture.md → src/lib/insights-validation.ts
- `Architecture & Data Flow` --references--> `JobInsights`  [INFERRED]
  AGENTS.md → src/lib/insights.ts
- `Architecture & Data Flow` --references--> `JobInsights`  [INFERRED]
  CLAUDE.md → src/lib/insights.ts
- `2. Normalize the payload` --references--> `JobInsights`  [INFERRED]
  docs/architecture.md → src/lib/insights.ts
- `Session storage` --references--> `JobInsights`  [INFERRED]
  docs/architecture.md → src/lib/insights.ts

## Import Cycles
- 2-file cycle: `src/entrypoints/options/App.tsx -> src/entrypoints/options/SettingsContent.tsx -> src/entrypoints/options/App.tsx`
- 2-file cycle: `src/lib/insights-validation.ts -> src/lib/insights.ts -> src/lib/insights-validation.ts`
- 3-file cycle: `src/entrypoints/options/App.tsx -> src/entrypoints/options/SettingsContent.tsx -> src/entrypoints/options/PortfolioComponents.tsx -> src/entrypoints/options/App.tsx`
- 3-file cycle: `src/entrypoints/options/App.tsx -> src/entrypoints/options/SettingsContent.tsx -> src/entrypoints/options/ProfileSection.tsx -> src/entrypoints/options/App.tsx`

## Communities (92 total, 13 thin omitted)

### Community 0 - "protocol.test.ts"
Cohesion: 0.12
Nodes (25): ContentWindow, main(), PendingReplay, ReplayTimer, ViewerMode, ClientPayProfile, isOptionalReplay(), isPageEvent() (+17 more)

### Community 1 - "interceptor.test.ts"
Cohesion: 0.13
Nodes (10): events, fakeWindow, fetchBody, globals, messageListeners, nativeJsonParseDescriptor, nativeResponseJsonDescriptor, nativeResponseTextDescriptor (+2 more)

### Community 2 - "SettingsIcons.tsx"
Cohesion: 0.06
Nodes (95): @base-ui/react@^1.8.0, @base-ui/react, AlertAction(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+87 more)

### Community 3 - "JobInsights"
Cohesion: 0.43
Nodes (7): 4. Naming Conventions & Expressiveness, 4. Naming Conventions & Expressiveness, BackgroundHistoryDependencies, JobInsights, ClientPayProfileInput, PageEvent, RuntimeMessage

### Community 4 - "class-variance-authority"
Cohesion: 0.17
Nodes (12): dependencies, class-variance-authority@^0.7.1, cn@^0.4.0, lucide-react@^1.48.0, motion@^14.14.0, react@^19.2.4, react-dom@^19.2.4, tw-animate-css@^1.4.0 (+4 more)

### Community 5 - "interceptor.ts"
Cohesion: 0.16
Nodes (23): main(), defendInspectionHook(), emitInsights(), inspectPayload(), installFetchAndResponseHooks(), inspectResponse(), wrapFetch(), wrapped() (+15 more)

### Community 6 - "Components"
Cohesion: 0.06
Nodes (30): Buttons, Cards / Containers, Chips, Colors, Components, Condition Notice Strip, Design System: Upwork Tools, Do: (+22 more)

### Community 7 - "FakeObjectStore"
Cohesion: 0.12
Nodes (5): FakeDatabase, FakeIndex, makeCursor(), FakeObjectStore, FakeTransaction

### Community 8 - "popup/App.tsx"
Cohesion: 0.07
Nodes (38): App(), buildPopupPersonalization(), EMPTY_COPY, EMPTY_PERSONALIZATION, mergePopupReadResult(), normalizedJobId(), PopupReadDependencies, readPersonalizationSources() (+30 more)

### Community 9 - "with"
Cohesion: 0.09
Nodes (21): runs-on, steps, jobs, build-and-release, name, on, push, workflow_dispatch (+13 more)

### Community 10 - "database.ts"
Cohesion: 0.15
Nodes (26): ALL_STORES, appendJobSnapshotIfChanged(), collectJobSnapshotEntries(), configureDatabaseSchema(), createStore(), createUpperBoundKeyRange(), DATABASE_NAME, DATABASE_STORES (+18 more)

### Community 11 - "theme.ts"
Cohesion: 0.17
Nodes (15): root, root, getCachedTheme(), getLegacyTheme(), applyInitialTheme(), applyThemeClass(), getStoredTheme(), getSystemPrefersDark() (+7 more)

### Community 12 - "options/App.tsx"
Cohesion: 0.14
Nodes (21): adjustEditingIndex(), draftFromEntry(), EMPTY_DRAFT, focusInputElement(), isHttpPortfolioUrl(), isSettingsPortfolioEntry(), isSettingsProfile(), LocalStorageArea (+13 more)

### Community 13 - "database.test.ts"
Cohesion: 0.28
Nodes (18): clearAllLocalData(), clearHistory(), clearStores(), requestResult(), runTransaction(), getApplication(), getJob(), getLatestJobCapture() (+10 more)

### Community 14 - "storage-degradation.test.ts"
Cohesion: 0.11
Nodes (8): application, FakeBrowser, job, RuntimeListener, snapshot, TestGlobals, testGlobals, watchlist

### Community 15 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, check, compile, dev, format, format:check, lint (+4 more)

### Community 16 - "react"
Cohesion: 0.26
Nodes (10): cn, react, InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupTextarea() (+2 more)

### Community 17 - "background-history.ts"
Cohesion: 0.15
Nodes (12): BackgroundHistoryState, createJobHistoryReader(), RETENTION_SWEEP_INTERVAL_MS, indexedDb(), openDatabase(), openDatabaseOnce(), FakeIndexedDB, fakeIndexedDB (+4 more)

### Community 18 - "motion"
Cohesion: 0.17
Nodes (9): motion, DatabaseBackupIconHandle, DatabaseBackupIconProps, RotateCCWIcon, RotateCCWIconHandle, RotateCCWIconProps, SettingsIcon, SettingsIconHandle (+1 more)

### Community 19 - "package.json"
Cohesion: 0.18
Nodes (10): description, oxlint@^1.86.0, @shadcn/lint@^0.2.0, name, packageManager, private, type, version (+2 more)

### Community 20 - "background.ts"
Cohesion: 0.17
Nodes (21): advanceTabGeneration(), currentTabJobId(), enqueueTabMutation(), getTabState(), isJobDetailsPage(), isValidCaptureMetadata(), metadataKey(), readJobHistory (+13 more)

### Community 21 - "Strict Clean Code & Engineering Guidelines"
Cohesion: 0.20
Nodes (10): 10. Testing & Verification Rigor, 1. File & Module Size Limits (Strict Rule), 2. SOLID Design Principles, 3. Core Software Principles: KISS, YAGNI, and DRY, 5. Functions & Control Flow, 6. Strict TypeScript & Type Safety, 7. Error Handling & Defensive Boundaries, 8. UI & Component Architecture (React & Tailwind) (+2 more)

### Community 22 - "utils.ts"
Cohesion: 0.22
Nodes (6): BriefcaseBusinessIconHandle, BriefcaseBusinessIconProps, SWAY_VARIANTS, PlusIcon, PlusIconHandle, PlusIconProps

### Community 23 - "Dr. Unslopovich’s diagnosis"
Cohesion: 0.29
Nodes (6): Critical, Dr. Unslopovich’s diagnosis, Minor, Not checked, Noticeable, Worth keeping

### Community 24 - "src_lib_utils_cn"
Cohesion: 0.22
Nodes (6): CircleCheckIconHandle, CircleCheckIconProps, PATH_VARIANTS, LockIcon, LockIconHandle, LockIconProps

### Community 25 - "portfolio.ts"
Cohesion: 0.13
Nodes (26): SettingsApp(), cancelPortfolioEdit(), clearLocalData(), clearPortfolioDraft(), deletePortfolioEntry(), savePortfolioEntry(), startNewPortfolioEntry(), createPortfolio() (+18 more)

### Community 26 - "clock.tsx"
Cohesion: 0.25
Nodes (7): ClockIcon, ClockIconHandle, ClockIconProps, HAND_TRANSITION, HAND_VARIANTS, MINUTE_HAND_TRANSITION, MINUTE_HAND_VARIANTS

### Community 27 - "watchlist.ts"
Cohesion: 0.18
Nodes (19): persistJobInsights(), removeWatchlistJob(), normalizeJobId(), bookmark, bookmarkJob(), Capture, captureRecord(), clearWatchlist() (+11 more)

### Community 28 - "isJobInsights"
Cohesion: 0.33
Nodes (12): JobWarning, SimilarJob, isHistoryEntry(), isJobInsights(), isNullableBooleanValue(), isNullableNumberValue(), isNullableStringValue(), isQualificationDetail() (+4 more)

### Community 30 - "Dr. Unslopovich’s treatment"
Cohesion: 0.40
Nodes (4): Before and after, Dr. Unslopovich’s treatment, Treatment self-check, Verification

### Community 32 - "PopupComponents.tsx"
Cohesion: 0.06
Nodes (86): Alert(), AlertDescription(), AlertTitle(), alertVariants, Badge(), badgeVariants, CircleCheckIcon, Skeleton() (+78 more)

### Community 34 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, @biomejs/biome@^2.5.10, shadcn@^4.21.0, @types/react@^19.2.14, @types/react-dom@^19.2.3, typescript@^5.9.3, web-ext@^10.5.0, @biomejs/biome (+5 more)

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

### Community 44 - "wxt"
Cohesion: 0.40
Nodes (4): @tailwindcss/vite@^4.3.3, wxt@^0.21.3, @tailwindcss/vite, wxt

### Community 45 - "Key Features"
Cohesion: 0.40
Nodes (5): 1. 🎯 Competition Intelligence, 2. 🔍 Client Quality & Payment Reality, 3. ⚖️ Your Fit & Qualification Audit, 4. ⚡ Local Power-User Workflow, Key Features

### Community 46 - "insights.ts"
Cohesion: 0.06
Nodes (55): deriveHiringWarnings(), hasHistoryAfterIdentityFilter(), HiringApplicationState, HiringHistoryEntry, HiringWarningLabel, HiringWarnings, HiringWarningsInput, validCount() (+47 more)

### Community 47 - "badge-alert.tsx"
Cohesion: 0.40
Nodes (4): BadgeAlertIcon, BadgeAlertIconHandle, BadgeAlertIconProps, ICON_VARIANTS

### Community 48 - "bookmark.tsx"
Cohesion: 0.40
Nodes (4): BOOKMARK_VARIANTS, BookmarkIcon, BookmarkIconHandle, BookmarkIconProps

### Community 49 - "check.tsx"
Cohesion: 0.40
Nodes (4): CheckIcon, CheckIconHandle, CheckIconProps, PATH_VARIANTS

### Community 50 - "chevron-down.tsx"
Cohesion: 0.40
Nodes (4): ChevronDownIcon, ChevronDownIconHandle, ChevronDownIconProps, DEFAULT_TRANSITION

### Community 51 - "copy.tsx"
Cohesion: 0.40
Nodes (4): CopyIcon, CopyIconHandle, CopyIconProps, DEFAULT_TRANSITION

### Community 52 - "external-link.tsx"
Cohesion: 0.40
Nodes (4): ARROW_VARIANTS, ExternalLinkIcon, ExternalLinkIconHandle, ExternalLinkIconProps

### Community 53 - "radio.tsx"
Cohesion: 0.40
Nodes (4): RadioIcon, RadioIconHandle, RadioIconProps, VARIANTS

### Community 54 - "shield-check.tsx"
Cohesion: 0.40
Nodes (4): PATH_VARIANTS, ShieldCheckIcon, ShieldCheckIconHandle, ShieldCheckIconProps

### Community 55 - "square-pen.tsx"
Cohesion: 0.40
Nodes (4): PEN_VARIANTS, SquarePenIcon, SquarePenIconHandle, SquarePenIconProps

### Community 56 - "sun.tsx"
Cohesion: 0.40
Nodes (4): PATH_VARIANTS, SunIcon, SunIconHandle, SunIconProps

### Community 57 - "sun-moon.tsx"
Cohesion: 0.40
Nodes (4): MOON_VARIANTS, SUN_VARIANTS, SunMoonIconHandle, SunMoonIconProps

### Community 58 - "x.tsx"
Cohesion: 0.40
Nodes (4): PATH_VARIANTS, XIcon, XIconHandle, XIconProps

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
Cohesion: 0.08
Nodes (17): createCursorRequest(), makeCursor(), day, FakeDatabase, FakeIndex, FakeIndexedDB, fakeIndexedDB, FakeObjectStore (+9 more)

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
- **9 isolated node(s):** `mock`, `resolveBadgeTextApplied`, `removedListener`, `listener`, `updatedListener` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 537 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `JobInsights` connect `JobInsights` to `protocol.test.ts`, `SettingsIcons.tsx`, `interceptor.ts`, `popup/App.tsx`, `database.ts`, `Repository Guidelines`, `storage-degradation.test.ts`, `background-history.ts`, `background.ts`, `watchlist.ts`, `watchlist.test.ts`, `isJobInsights`, `PopupComponents.tsx`, `Capture lifecycle`, `pay-profile.ts`, `insights.ts`, `Storage model`, `Repository Guidelines`, `database.test-support.ts`, `background.test-support.ts`, `storage.ts`, `Upwork Tools`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `JobInsights` (e.g. with `4. Naming Conventions & Expressiveness` and `Architecture & Data Flow`) actually correct?**
  _`JobInsights` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `mock`, `resolveBadgeTextApplied`, `removedListener` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `protocol.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11612903225806452 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `SettingsIcons.tsx`, `class-variance-authority`, `popup/App.tsx`, `theme.ts`, `options/App.tsx`, `motion`, `package.json`, `utils.ts`, `src_lib_utils_cn`, `clock.tsx`, `PopupComponents.tsx`, `delete.tsx`, `map-pin.tsx`, `moon.tsx`, `user.tsx`, `badge-alert.tsx`, `bookmark.tsx`, `check.tsx`, `chevron-down.tsx`, `copy.tsx`, `external-link.tsx`, `radio.tsx`, `shield-check.tsx`, `square-pen.tsx`, `sun.tsx`, `sun-moon.tsx`, `x.tsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `interceptor.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Upwork Tools` connect `Upwork Tools` to `Repository Guidelines`, `Architecture`, `For Developers & Contributors`, `Key Features`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._