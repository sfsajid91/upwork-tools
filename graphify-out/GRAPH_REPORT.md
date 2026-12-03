# Graph Report - upwork-tools  (2026-12-03)

## Corpus Check
- 125 files · ~75,226 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .lock 1)

## Summary
- 1264 nodes · 2966 edges · 67 communities (57 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `62cfa7cb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- protocol.test.ts
- interceptor.test.ts
- SettingsContent.tsx
- JobInsights
- dependencies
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
- tracker.ts
- ProfileSection.tsx
- background-history.ts
- history.ts
- SettingsComponents.tsx
- background.ts
- PortfolioComponents.tsx
- database.test-support.ts
- Dr. Unslopovich’s diagnosis
- velocity.ts
- portfolio.ts
- content.test.ts
- watchlist.ts
- isJobInsights
- installStorage
- Dr. Unslopovich’s treatment
- Surface brief: Upwork Tools popup
- PopupComponents.tsx
- StorageArea
- package.json
- Status
- pay-profile.ts
- insights.ts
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
1. `JobInsights` - 37 edges
2. `WatchlistSection()` - 30 edges
3. `SettingsContent()` - 29 edges
4. `normalizeJobId()` - 29 edges
5. `AvailableState()` - 28 edges
6. `runTransaction()` - 27 edges
7. `Button()` - 26 edges
8. `isJobInsights()` - 26 edges
9. `SettingsApp()` - 25 edges
10. `normalizeJobInsights()` - 25 edges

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

## Communities (67 total, 10 thin omitted)

### Community 0 - "protocol.test.ts"
Cohesion: 0.10
Nodes (28): ContentWindow, main(), PendingReplay, ReplayTimer, SimilarJob, isClientPayProfile(), isConversionStats(), isJobHistoryCapture() (+20 more)

### Community 1 - "interceptor.test.ts"
Cohesion: 0.13
Nodes (10): events, fakeWindow, fetchBody, globals, messageListeners, nativeJsonParseDescriptor, nativeResponseJsonDescriptor, nativeResponseTextDescriptor (+2 more)

### Community 2 - "SettingsContent.tsx"
Cohesion: 0.11
Nodes (34): Alert(), AlertAction(), AlertTitle(), alertVariants, Empty(), EmptyDescription(), EmptyHeader(), EmptyMedia() (+26 more)

### Community 3 - "JobInsights"
Cohesion: 0.36
Nodes (8): 4. Naming Conventions & Expressiveness, 4. Naming Conventions & Expressiveness, BackgroundHistoryDependencies, JobInsights, ClientPayProfileInput, PageEvent, RuntimeMessage, QualificationDetail

### Community 4 - "dependencies"
Cohesion: 0.25
Nodes (7): dependencies, @base-ui/react@^1.8.0, class-variance-authority@^0.7.1, cn@^0.4.0, lucide-react@^1.48.0, react@^19.2.4, @base-ui/react

### Community 5 - "interceptor.ts"
Cohesion: 0.13
Nodes (24): main(), defendInspectionHook(), emitInsights(), inspectPayload(), installFetchAndResponseHooks(), inspectResponse(), wrapFetch(), wrapped() (+16 more)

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
Cohesion: 0.15
Nodes (26): ALL_STORES, appendJobSnapshotIfChanged(), collectJobSnapshotEntries(), configureDatabaseSchema(), createStore(), createUpperBoundKeyRange(), DATABASE_NAME, DATABASE_STORES (+18 more)

### Community 11 - "theme.ts"
Cohesion: 0.15
Nodes (17): react-dom@^19.2.4, react-dom, root, root, getCachedTheme(), getLegacyTheme(), applyInitialTheme(), applyThemeClass() (+9 more)

### Community 12 - "options/App.tsx"
Cohesion: 0.11
Nodes (29): wxt, adjustEditingIndex(), draftFromEntry(), EMPTY_DRAFT, focusInputElement(), isHttpPortfolioUrl(), isSettingsPortfolioEntry(), isSettingsProfile() (+21 more)

### Community 13 - "database.test.ts"
Cohesion: 0.26
Nodes (19): clearAllLocalData(), clearHistory(), clearStores(), requestResult(), runTransaction(), getApplication(), getJob(), getLatestJobCapture() (+11 more)

### Community 14 - "storage-degradation.test.ts"
Cohesion: 0.11
Nodes (8): application, FakeBrowser, job, RuntimeListener, snapshot, TestGlobals, testGlobals, watchlist

### Community 15 - "tracker.ts"
Cohesion: 0.21
Nodes (15): APPLICATION_STATES, copyRecord(), createApplicationRecord(), isApplicationState(), laterTimestamp(), mergeApplicationRecords(), mergeState(), mergeTrackerRecords (+7 more)

### Community 16 - "ProfileSection.tsx"
Cohesion: 0.12
Nodes (26): class-variance-authority, cn, react, Field(), FieldDescription(), FieldError(), FieldGroup(), FieldLabel() (+18 more)

### Community 17 - "background-history.ts"
Cohesion: 0.18
Nodes (11): BackgroundHistoryState, createJobHistoryReader(), RETENTION_SWEEP_INTERVAL_MS, indexedDb(), openDatabase(), openDatabaseOnce(), HISTORY_RETENTION_DAYS, fakeIndexedDB (+3 more)

### Community 18 - "history.ts"
Cohesion: 0.29
Nodes (9): compareSnapshots(), getJobSnapshotSummary, JobSnapshotSummary, listValidJobSnapshots, queryJobSnapshots(), summarizeJobSnapshots(), validJobId(), validSnapshot() (+1 more)

### Community 19 - "SettingsComponents.tsx"
Cohesion: 0.16
Nodes (21): lucide-react, buttonVariants, Card(), CardAction(), CardContent(), CardDescription(), CardHeader(), cardVariants (+13 more)

### Community 20 - "background.ts"
Cohesion: 0.17
Nodes (21): advanceTabGeneration(), currentTabJobId(), enqueueTabMutation(), getTabState(), isJobDetailsPage(), isValidCaptureMetadata(), metadataKey(), readJobHistory (+13 more)

### Community 21 - "PortfolioComponents.tsx"
Cohesion: 0.36
Nodes (17): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay() (+9 more)

### Community 22 - "database.test-support.ts"
Cohesion: 0.20
Nodes (8): day, FakeIndexedDB, fakeIndexedDB, FakeRequest, KeyRangeLike, latestInsights, snapshot(), StoreData

### Community 23 - "Dr. Unslopovich’s diagnosis"
Cohesion: 0.29
Nodes (6): Critical, Dr. Unslopovich’s diagnosis, Minor, Not checked, Noticeable, Worth keeping

### Community 24 - "velocity.ts"
Cohesion: 0.36
Nodes (6): calculateProposalVelocity(), formatProposalVelocity(), MIN_PROPOSAL_VELOCITY_INTERVAL_MS, timestampMs(), VelocityTimestamp, start

### Community 25 - "portfolio.ts"
Cohesion: 0.16
Nodes (21): deletePortfolioEntry(), savePortfolioEntry(), createPortfolio(), createPortfolioEntry, ExtensionApi, listPortfolio(), listPortfolioEntries, LocalStorage (+13 more)

### Community 26 - "content.test.ts"
Cohesion: 0.29
Nodes (6): fakeBrowser, fakeWindow, globals, MessageListener, runtimeListeners, windowListeners

### Community 27 - "watchlist.ts"
Cohesion: 0.23
Nodes (15): persistJobInsights(), normalizeJobId(), bookmark, bookmarkJob(), Capture, captureRecord(), clearWatchlistData, get (+7 more)

### Community 28 - "isJobInsights"
Cohesion: 0.44
Nodes (10): JobWarning, isHistoryEntry(), isJobInsights(), isNullableBooleanValue(), isNullableNumberValue(), isNullableStringValue(), isQualificationDetail(), isSimilarJob() (+2 more)

### Community 30 - "Dr. Unslopovich’s treatment"
Cohesion: 0.40
Nodes (4): Before and after, Dr. Unslopovich’s treatment, Treatment self-check, Verification

### Community 32 - "PopupComponents.tsx"
Cohesion: 0.07
Nodes (80): AlertDescription(), Badge(), badgeVariants, Skeleton(), ApplicantHistoryChart(), handlePointKeyDown(), selectIndex(), buildChartPoints() (+72 more)

### Community 34 - "package.json"
Cohesion: 0.05
Nodes (44): tw-animate-css@^1.4.0, description, devDependencies, @biomejs/biome@^2.5.10, oxlint@^1.86.0, shadcn@^4.21.0, @shadcn/lint@^0.2.0, tailwindcss@^4.3.3 (+36 more)

### Community 35 - "Status"
Cohesion: 0.50
Nodes (4): DataSectionProps, ProfileSectionProps, Status, WatchlistSectionProps

### Community 43 - "pay-profile.ts"
Cohesion: 0.25
Nodes (12): ClientHistoryEntry, averageRecentFixedPayment(), ClientPayProfile, deriveClientPayProfile(), fixedPayments(), HistoricalHourlyRateRecord, medianRecentFixedPayment(), PayProfileHistoryEntry (+4 more)

### Community 46 - "insights.ts"
Cohesion: 0.06
Nodes (56): deriveHiringWarnings(), hasHistoryAfterIdentityFilter(), HiringApplicationState, HiringHistoryEntry, HiringWarningLabel, HiringWarnings, HiringWarningsInput, validCount() (+48 more)

### Community 69 - "settings.ts"
Cohesion: 0.15
Nodes (30): PersonalizationSources, enqueueThemeOperation(), ExtensionApi, getPortfolio(), getStorageArea(), getUiSettings(), getUserProfile(), initializeTheme() (+22 more)

### Community 81 - "Repository Guidelines"
Cohesion: 0.09
Nodes (21): 10. Testing & Verification Rigor, 1. File & Module Size Limits (Strict Rule), 2. SOLID Design Principles, 3. Core Software Principles: KISS, YAGNI, and DRY, 5. Functions & Control Flow, 6. Strict TypeScript & Type Safety, 7. Error Handling & Defensive Boundaries, 8. UI & Component Architecture (React & Tailwind) (+13 more)

### Community 89 - "database.test-support.ts"
Cohesion: 0.10
Nodes (9): createCursorRequest(), makeCursor(), FakeDatabase, FakeIndex, FakeObjectStore, FakeTransaction, isKeyRange(), isValidIndexKey() (+1 more)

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
Cohesion: 0.16
Nodes (13): aggregateConversionStats(), ConversionStats, ApplicationState, ApplicationRecord, CLEARABLE_STORAGE_SCOPES, ClearableStorageScope, LatestJobCaptureRecord, LocalStorageRecord (+5 more)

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
Cohesion: 0.09
Nodes (21): Upwork Tools Product Definition, 1. 🎯 Competition Intelligence, 2. 🔍 Client Quality & Payment Reality, 3. ⚖️ Your Fit & Qualification Audit, 4. ⚡ Local Power-User Workflow, Contributing, Development & Testing, For Developers & Contributors (+13 more)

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
Cohesion: 0.12
Nodes (16): 1. Observe an existing response, 2. Normalize the payload, 3. Cross the page boundary, 4. Persist and isolate by tab, Architecture, Capture lifecycle, Extension contexts, Failure and security boundaries (+8 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 459 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `JobInsights` connect `JobInsights` to `protocol.test.ts`, `SettingsContent.tsx`, `interceptor.ts`, `popup/App.tsx`, `database.ts`, `Repository Guidelines`, `storage-degradation.test.ts`, `background-history.ts`, `background.ts`, `database.test-support.ts`, `Architecture`, `watchlist.ts`, `watchlist.test.ts`, `isJobInsights`, `PopupComponents.tsx`, `pay-profile.ts`, `insights.ts`, `Repository Guidelines`, `background.test-support.ts`, `storage.ts`, `Upwork Tools`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `JobInsights` (e.g. with `4. Naming Conventions & Expressiveness` and `Architecture & Data Flow`) actually correct?**
  _`JobInsights` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `listener`, `removedListener`, `updatedListener` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `protocol.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10317460317460317 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ProfileSection.tsx` to `PopupComponents.tsx`, `package.json`, `SettingsContent.tsx`, `dependencies`, `popup/App.tsx`, `theme.ts`, `options/App.tsx`, `SettingsComponents.tsx`, `PortfolioComponents.tsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `interceptor.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `SettingsContent.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1109936575052854 - nodes in this community are weakly interconnected._