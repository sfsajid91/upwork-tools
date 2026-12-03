# Graph Report - upwork-tools  (2026-12-03)

## Corpus Check
- 119 files · ~71,959 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .lock 1)

## Summary
- 1206 nodes · 2789 edges · 76 communities (61 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4a691535`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- protocol.ts
- interceptor.test.ts
- devDependencies
- JobInsights
- dependencies
- interceptor.ts
- Components
- FakeObjectStore
- background.ts
- with
- database.ts
- theme.ts
- options/App.tsx
- database.test.ts
- storage-degradation.test.ts
- tracker.ts
- watchlist.ts
- background-history.ts
- history.ts
- SettingsComponents.tsx
- restrictions.ts
- Strict Clean Code & Engineering Guidelines
- database.test-support.ts
- hiring-warnings.ts
- velocity.ts
- portfolio.ts
- content.test.ts
- Capture lifecycle
- Key Features
- installStorage
- Storage model
- Surface brief: Upwork Tools popup
- PopupComponents.tsx
- StorageArea
- @biomejs/biome@^2.5.10
- shadcn@^4.21.0
- @types/react-dom@^19.2.3
- typescript@^5.9.3
- @wxt-dev/module-react@^1.1.5
- isJobInsights
- pay-profile.ts
- insights.ts
- popup/App.tsx
- settings.ts
- qualification.ts
- Repository Guidelines
- database.test-support.ts
- vcs
- background.test-support.ts
- source
- scripts
- storage.ts
- package.json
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
- For Developers & Contributors
- Matchers
- components.json
- .oxlintrc.json
- applicant-metrics.ts

## God Nodes (most connected - your core abstractions)
1. `JobInsights` - 37 edges
2. `Badge()` - 29 edges
3. `normalizeJobId()` - 29 edges
4. `AvailableState()` - 28 edges
5. `runTransaction()` - 27 edges
6. `isJobInsights()` - 26 edges
7. `normalizeJobInsights()` - 25 edges
8. `Button()` - 24 edges
9. `cn` - 22 edges
10. `react` - 21 edges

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

## Communities (76 total, 15 thin omitted)

### Community 0 - "protocol.ts"
Cohesion: 0.09
Nodes (30): ContentWindow, main(), PendingReplay, ReplayTimer, SimilarJob, ViewerMode, ClientPayProfile, isClientPayProfile() (+22 more)

### Community 1 - "interceptor.test.ts"
Cohesion: 0.09
Nodes (14): events, fakeWindow, fetchBody, globals, messageListeners, nativeJsonParseDescriptor, nativeResponseJsonDescriptor, nativeResponseTextDescriptor (+6 more)

### Community 2 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, oxlint@^1.86.0, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, @types/react@^19.2.14, wxt@^0.21.3, oxlint, tailwindcss (+3 more)

### Community 3 - "JobInsights"
Cohesion: 0.36
Nodes (8): 4. Naming Conventions & Expressiveness, 4. Naming Conventions & Expressiveness, BackgroundHistoryDependencies, JobInsights, ClientPayProfileInput, PageEvent, RuntimeMessage, QualificationDetail

### Community 4 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @base-ui/react@^1.8.0, class-variance-authority@^0.7.1, cn@^0.4.0, lucide-react@^1.48.0, react@^19.2.4, react-dom@^19.2.4, tw-animate-css@^1.4.0 (+3 more)

### Community 5 - "interceptor.ts"
Cohesion: 0.13
Nodes (24): main(), defendInspectionHook(), emitInsights(), inspectPayload(), installFetchAndResponseHooks(), inspectResponse(), wrapFetch(), wrapped() (+16 more)

### Community 6 - "Components"
Cohesion: 0.06
Nodes (30): Buttons, Cards / Containers, Chips, Colors, Components, Condition Notice Strip, Design System: Upwork Tools, Do: (+22 more)

### Community 7 - "FakeObjectStore"
Cohesion: 0.10
Nodes (7): FakeDatabase, FakeIndex, makeCursor(), FakeIndexedDB, FakeObjectStore, FakeRequest, FakeTransaction

### Community 8 - "background.ts"
Cohesion: 0.17
Nodes (21): advanceTabGeneration(), currentTabJobId(), enqueueTabMutation(), getTabState(), isJobDetailsPage(), isValidCaptureMetadata(), metadataKey(), readJobHistory (+13 more)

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
Cohesion: 0.17
Nodes (18): adjustEditingIndex(), draftFromEntry(), EMPTY_DRAFT, isHttpPortfolioUrl(), isSettingsPortfolioEntry(), isSettingsProfile(), LocalStorageArea, parseHourlyRate() (+10 more)

### Community 13 - "database.test.ts"
Cohesion: 0.26
Nodes (19): clearAllLocalData(), clearHistory(), clearStores(), requestResult(), runTransaction(), getApplication(), getJob(), getLatestJobCapture() (+11 more)

### Community 14 - "storage-degradation.test.ts"
Cohesion: 0.11
Nodes (8): application, FakeBrowser, job, RuntimeListener, snapshot, TestGlobals, testGlobals, watchlist

### Community 15 - "tracker.ts"
Cohesion: 0.21
Nodes (15): APPLICATION_STATES, copyRecord(), createApplicationRecord(), isApplicationState(), laterTimestamp(), mergeApplicationRecords(), mergeState(), mergeTrackerRecords (+7 more)

### Community 16 - "watchlist.ts"
Cohesion: 0.23
Nodes (15): persistJobInsights(), normalizeJobId(), bookmark, bookmarkJob(), Capture, captureRecord(), clearWatchlistData, get (+7 more)

### Community 17 - "background-history.ts"
Cohesion: 0.18
Nodes (11): BackgroundHistoryState, createJobHistoryReader(), RETENTION_SWEEP_INTERVAL_MS, indexedDb(), openDatabase(), openDatabaseOnce(), HISTORY_RETENTION_DAYS, fakeIndexedDB (+3 more)

### Community 18 - "history.ts"
Cohesion: 0.29
Nodes (9): compareSnapshots(), getJobSnapshotSummary, JobSnapshotSummary, listValidJobSnapshots, queryJobSnapshots(), summarizeJobSnapshots(), validJobId(), validSnapshot() (+1 more)

### Community 19 - "SettingsComponents.tsx"
Cohesion: 0.08
Nodes (66): @base-ui/react, react, AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter() (+58 more)

### Community 20 - "restrictions.ts"
Cohesion: 0.44
Nodes (9): earningsLabel(), firstString(), labels(), meaningfulString(), parseRestrictions, positiveNumber(), record(), RecordValue (+1 more)

### Community 21 - "Strict Clean Code & Engineering Guidelines"
Cohesion: 0.20
Nodes (10): 10. Testing & Verification Rigor, 1. File & Module Size Limits (Strict Rule), 2. SOLID Design Principles, 3. Core Software Principles: KISS, YAGNI, and DRY, 5. Functions & Control Flow, 6. Strict TypeScript & Type Safety, 7. Error Handling & Defensive Boundaries, 8. UI & Component Architecture (React & Tailwind) (+2 more)

### Community 22 - "database.test-support.ts"
Cohesion: 0.20
Nodes (8): day, FakeIndexedDB, fakeIndexedDB, FakeRequest, KeyRangeLike, latestInsights, snapshot(), StoreData

### Community 23 - "hiring-warnings.ts"
Cohesion: 0.27
Nodes (8): deriveHiringWarnings(), hasHistoryAfterIdentityFilter(), HiringApplicationState, HiringHistoryEntry, HiringWarningLabel, HiringWarnings, HiringWarningsInput, validCount()

### Community 24 - "velocity.ts"
Cohesion: 0.36
Nodes (6): calculateProposalVelocity(), formatProposalVelocity(), MIN_PROPOSAL_VELOCITY_INTERVAL_MS, timestampMs(), VelocityTimestamp, start

### Community 25 - "portfolio.ts"
Cohesion: 0.13
Nodes (28): SettingsApp(), clearLocalData(), deletePortfolioEntry(), load(), removeWatchlistJob(), savePortfolioEntry(), startNewPortfolioEntry(), createPortfolio() (+20 more)

### Community 26 - "content.test.ts"
Cohesion: 0.29
Nodes (6): fakeBrowser, fakeWindow, globals, MessageListener, runtimeListeners, windowListeners

### Community 27 - "Capture lifecycle"
Cohesion: 0.40
Nodes (5): 1. Observe an existing response, 2. Normalize the payload, 3. Cross the page boundary, 4. Persist and isolate by tab, Capture lifecycle

### Community 28 - "Key Features"
Cohesion: 0.40
Nodes (5): 1. 🎯 Competition Intelligence, 2. 🔍 Client Quality & Payment Reality, 3. ⚖️ Your Fit & Qualification Audit, 4. ⚡ Local Power-User Workflow, Key Features

### Community 30 - "Storage model"
Cohesion: 0.50
Nodes (4): IndexedDB, Local settings, Session storage, Storage model

### Community 32 - "PopupComponents.tsx"
Cohesion: 0.07
Nodes (83): class-variance-authority, cn, Alert(), AlertDescription(), AlertTitle(), alertVariants, Badge(), badgeVariants (+75 more)

### Community 39 - "isJobInsights"
Cohesion: 0.44
Nodes (10): JobWarning, isHistoryEntry(), isJobInsights(), isNullableBooleanValue(), isNullableNumberValue(), isNullableStringValue(), isQualificationDetail(), isSimilarJob() (+2 more)

### Community 43 - "pay-profile.ts"
Cohesion: 0.31
Nodes (10): ClientHistoryEntry, averageRecentFixedPayment(), deriveClientPayProfile(), fixedPayments(), HistoricalHourlyRateRecord, medianRecentFixedPayment(), PayProfileHistoryEntry, positiveFinite() (+2 more)

### Community 46 - "insights.ts"
Cohesion: 0.27
Nodes (18): applicationState(), firstNumber(), firstString(), historyTimestamp(), nonNegativeInteger(), normalizeHistory(), normalizeJobInsights(), normalizeSimilarJobs() (+10 more)

### Community 62 - "popup/App.tsx"
Cohesion: 0.07
Nodes (37): App(), buildPopupPersonalization(), EMPTY_PERSONALIZATION, mergePopupReadResult(), normalizedJobId(), PopupReadDependencies, readPersonalizationSources(), readPopupInsights() (+29 more)

### Community 69 - "settings.ts"
Cohesion: 0.15
Nodes (30): PersonalizationSources, enqueueThemeOperation(), ExtensionApi, getPortfolio(), getStorageArea(), getUiSettings(), getUserProfile(), initializeTheme() (+22 more)

### Community 73 - "qualification.ts"
Cohesion: 0.19
Nodes (19): deriveQualificationSummary, detailFrom(), firstText(), isAny(), isDefaultLabel(), isDefaultZeroRequirement(), isJssRequirement(), isMeaninglessClientRequirement() (+11 more)

### Community 81 - "Repository Guidelines"
Cohesion: 0.17
Nodes (11): Architecture & Data Flow, Code Conventions & Common Patterns, Development Commands, graphify, Important Files, Key Directories, Maintaining this file, Project Overview (+3 more)

### Community 89 - "database.test-support.ts"
Cohesion: 0.10
Nodes (9): createCursorRequest(), makeCursor(), FakeDatabase, FakeIndex, FakeObjectStore, FakeTransaction, isKeyRange(), isValidIndexKey() (+1 more)

### Community 99 - "vcs"
Cohesion: 0.40
Nodes (5): vcs, clientKind, defaultBranch, enabled, useIgnoreFile

### Community 100 - "background.test-support.ts"
Cohesion: 0.10
Nodes (25): STORE_JOB_INSIGHTS, badgeBackgroundCalls, badgeTextCalls, Deferred, deferred(), fakeBrowser, insights, listener (+17 more)

### Community 103 - "source"
Cohesion: 0.50
Nodes (4): source, assist, actions, organizeImports

### Community 107 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, check, compile, dev, format, format:check, lint (+4 more)

### Community 110 - "storage.ts"
Cohesion: 0.17
Nodes (12): aggregateConversionStats(), ConversionStats, ApplicationState, ApplicationRecord, CLEARABLE_STORAGE_SCOPES, ClearableStorageScope, LatestJobCaptureRecord, LocalStorageRecord (+4 more)

### Community 112 - "package.json"
Cohesion: 0.18
Nodes (10): description, @shadcn/lint@^0.2.0, web-ext@^10.5.0, name, packageManager, private, type, version (+2 more)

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

### Community 166 - "For Developers & Contributors"
Cohesion: 0.33
Nodes (6): For Developers & Contributors, 🚀 For Freelancers & Users (No Coding Required), Installation & Quick Start, Prerequisites, Production Builds, Setup & Development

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 441 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `JobInsights` connect `JobInsights` to `protocol.ts`, `interceptor.ts`, `background.ts`, `database.ts`, `Repository Guidelines`, `storage-degradation.test.ts`, `watchlist.ts`, `background-history.ts`, `SettingsComponents.tsx`, `database.test-support.ts`, `Capture lifecycle`, `watchlist.test.ts`, `Storage model`, `PopupComponents.tsx`, `isJobInsights`, `pay-profile.ts`, `insights.ts`, `popup/App.tsx`, `Repository Guidelines`, `background.test-support.ts`, `storage.ts`, `Upwork Tools`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `JobInsights` (e.g. with `4. Naming Conventions & Expressiveness` and `Architecture & Data Flow`) actually correct?**
  _`JobInsights` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `mock`, `resolveBadgeTextApplied`, `removedListener` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `protocol.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09246088193456614 - nodes in this community are weakly interconnected._
- **Why does `react` connect `SettingsComponents.tsx` to `PopupComponents.tsx`, `dependencies`, `theme.ts`, `options/App.tsx`, `package.json`, `popup/App.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `interceptor.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09057971014492754 - nodes in this community are weakly interconnected._
- **Why does `Upwork Tools` connect `Upwork Tools` to `Repository Guidelines`, `Architecture`, `Key Features`, `For Developers & Contributors`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._