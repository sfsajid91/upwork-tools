import { useCallback, useEffect, useRef, useState } from 'react';
import { browser } from 'wxt/browser';
import type { JobInsights } from '../../lib/insights';
import { isJobInsights } from '../../lib/insights';
import { isJobPage, normalizeJobId } from '../../lib/job-page';
import { rankPortfolioMatches } from '../../lib/portfolio-match';
import {
  GET_JOB_HISTORY,
  GET_JOB_INSIGHTS,
  isJobHistoryResponse,
  type JobHistoryResponse,
  type RuntimeMessage,
} from '../../lib/protocol';
import { getPortfolio, getUserProfile } from '../../lib/settings';
import { matchSkills } from '../../lib/skill-match';
import { useTheme } from '../../lib/theme';
import { bookmarkWatchlist, getWatchlistJob, removeWatchlist } from '../../lib/watchlist';
import {
  AvailableState,
  EmptyState,
  LoadingState,
  type PopupPersonalization,
  type WatchlistStatus,
} from './InsightsView';
import { TopNav } from './TopNav';

export type ViewState =
  | { kind: 'loading' }
  | { kind: 'empty'; reason: 'not-job' | 'no-capture' }
  | { kind: 'error'; message: string }
  | {
      kind: 'ready';
      insights: JobInsights;
      history: JobHistoryResponse | null;
      personalization: PopupPersonalization;
      historyFallback?: boolean;
      watchlistStatus: WatchlistStatus;
      watchlistBusy?: boolean;
    };

export type PopupReadDependencies = {
  queryActiveTab: () => Promise<{ id?: number; url?: string } | undefined>;
  sendMessage: (message: RuntimeMessage) => Promise<unknown>;
  onInsightsReady?: (state: Extract<ViewState, { kind: 'ready' }>) => void;
  onWatchlistReady?: (status: WatchlistStatus) => void;
  readProfile?: typeof getUserProfile;
  readPortfolio?: typeof getPortfolio;
  readWatchlist?: (insights: JobInsights) => Promise<WatchlistStatus>;
};

const READ_ERROR_MESSAGE =
  'The extension could not read this tab. Check again or reload the Upwork job page.';
const EMPTY_COPY = {
  'not-job': {
    title: 'Open an Upwork job',
    copy: 'This tab is not an Upwork job page. Open a job to see its proposals and client details.',
  },
  'no-capture': {
    title: 'No job insight yet',
    copy: 'Open an Upwork job and let its details load. Then check this tab again.',
  },
} as const;
const EMPTY_PERSONALIZATION: PopupPersonalization = {
  fallbackHourlyRate: null,
  skillMatch: null,
  portfolioMatches: [],
};

interface PersonalizationSources {
  profile: Awaited<ReturnType<typeof getUserProfile>>;
  portfolio: Awaited<ReturnType<typeof getPortfolio>>;
}

async function readPersonalizationSources(
  readProfile: typeof getUserProfile = getUserProfile,
  readPortfolio: typeof getPortfolio = getPortfolio,
): Promise<PersonalizationSources | null> {
  try {
    const [profile, portfolio] = await Promise.all([readProfile(), readPortfolio()]);
    return { profile, portfolio };
  } catch {
    return null;
  }
}

function buildPopupPersonalization(
  insights: JobInsights,
  sources: PersonalizationSources | null,
): PopupPersonalization {
  if (!sources) return EMPTY_PERSONALIZATION;
  return {
    fallbackHourlyRate: sources.profile?.hourlyRate ?? null,
    skillMatch: matchSkills({
      profileSkills: sources.profile?.skills ?? null,
      ontologySkills: insights.job.skills,
      additionalSkills: [],
    }),
    portfolioMatches: rankPortfolioMatches(sources.portfolio, {
      title: insights.job.title,
      skills: insights.job.skills,
    }),
  };
}

export async function readPopupPersonalization(
  insights: JobInsights,
): Promise<PopupPersonalization> {
  const sources = await readPersonalizationSources();
  return buildPopupPersonalization(insights, sources);
}

function normalizedJobId(insights: JobInsights): string | null {
  return normalizeJobId(insights.job.id);
}

export async function readWatchlistStatus(insights: JobInsights): Promise<WatchlistStatus> {
  const jobId = normalizedJobId(insights);
  if (!jobId) return { kind: 'unavailable', reason: 'missing-id' };
  try {
    return (await getWatchlistJob(jobId)) ? { kind: 'saved' } : { kind: 'not-saved' };
  } catch {
    return { kind: 'unavailable', reason: 'storage' };
  }
}

function readyWithWatchlist(
  result: Exclude<ViewState, { kind: 'loading' }>,
  watchlistStatus: WatchlistStatus,
): Exclude<ViewState, { kind: 'loading' }> {
  return result.kind === 'ready' ? { ...result, watchlistStatus } : result;
}

export function mergePopupReadResult(
  current: ViewState,
  result: Exclude<ViewState, { kind: 'loading' }>,
): Exclude<ViewState, { kind: 'loading' }> {
  if (current.kind !== 'ready' || result.kind !== 'ready') return result;
  return {
    ...result,
    watchlistStatus: current.watchlistStatus,
    watchlistBusy: current.watchlistBusy,
  };
}

export async function readPopupInsights({
  queryActiveTab,
  sendMessage,
  onInsightsReady,
  onWatchlistReady,
  readProfile = getUserProfile,
  readPortfolio = getPortfolio,
  readWatchlist = readWatchlistStatus,
}: PopupReadDependencies): Promise<Exclude<ViewState, { kind: 'loading' }>> {
  const personalizationSourcesPromise = readPersonalizationSources(readProfile, readPortfolio);

  try {
    const tab = await queryActiveTab();
    if (tab?.id === undefined) throw new Error('No active tab');
    const insights = await sendMessage({ type: GET_JOB_INSIGHTS, tabId: tab.id });
    if (insights === null) {
      return {
        kind: 'empty',
        reason: tab.url !== undefined && !isJobPage(tab.url) ? 'not-job' : 'no-capture',
      };
    }
    if (!isJobInsights(insights)) return { kind: 'error', message: READ_ERROR_MESSAGE };

    const jobId = normalizedJobId(insights) ?? '';
    let resolvedWatchlistStatus: WatchlistStatus | null = null;
    let insightsEmitted = false;

    const watchlistPromise = readWatchlist(insights).then((status) => {
      resolvedWatchlistStatus = status;
      if (insightsEmitted) {
        onWatchlistReady?.(status);
      }
      return status;
    });

    const historyPromise: Promise<{
      history: JobHistoryResponse | null;
      historyFallback: boolean;
    }> = jobId
      ? sendMessage({ type: GET_JOB_HISTORY, tabId: tab.id, jobId })
          .then((history) => {
            const validHistory = isJobHistoryResponse(history) && history.jobId === jobId;
            return {
              history: validHistory ? history : null,
              historyFallback: !validHistory,
            };
          })
          .catch(() => ({ history: null, historyFallback: true }))
      : Promise.resolve({ history: null, historyFallback: false });

    const personalization = buildPopupPersonalization(
      insights,
      await personalizationSourcesPromise,
    );
    const sessionReady: Extract<ViewState, { kind: 'ready' }> = {
      kind: 'ready',
      insights,
      history: null,
      personalization,
      watchlistStatus: resolvedWatchlistStatus ?? { kind: 'unavailable', reason: 'storage' },
    };
    insightsEmitted = true;
    onInsightsReady?.(sessionReady);

    const [historyOutcome, watchlistStatus] = await Promise.all([historyPromise, watchlistPromise]);
    return readyWithWatchlist(
      {
        ...sessionReady,
        history: historyOutcome.history,
        historyFallback: historyOutcome.historyFallback || undefined,
      },
      watchlistStatus,
    );
  } catch {
    return { kind: 'error', message: READ_ERROR_MESSAGE };
  }
}

function App() {
  const { mode, cycleTheme } = useTheme();
  const [state, setState] = useState<ViewState>({ kind: 'loading' });
  const [isCheckingTab, setIsCheckingTab] = useState(false);
  const requestInFlight = useRef(false);

  const readInsights = useCallback(async () => {
    if (requestInFlight.current) return;
    requestInFlight.current = true;
    setIsCheckingTab(true);

    try {
      const result = await readPopupInsights({
        queryActiveTab: async () => {
          const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
          return tab;
        },
        sendMessage: (message) => browser.runtime.sendMessage(message),
        onInsightsReady: setState,
        onWatchlistReady: (watchlistStatus) => {
          setState((current) =>
            current.kind === 'ready' ? { ...current, watchlistStatus } : current,
          );
        },
      });
      setState((current) => mergePopupReadResult(current, result));
    } finally {
      requestInFlight.current = false;
      setIsCheckingTab(false);
    }
  }, []);

  const toggleWatchlist = useCallback(async () => {
    if (state.kind !== 'ready' || state.watchlistBusy) return;
    const jobId = normalizedJobId(state.insights);
    if (!jobId || state.watchlistStatus.kind === 'unavailable') return;
    const shouldRemove = state.watchlistStatus.kind === 'saved';
    setState((current) =>
      current.kind === 'ready' ? { ...current, watchlistBusy: true } : current,
    );
    try {
      const changed = shouldRemove
        ? await removeWatchlist(jobId)
        : await bookmarkWatchlist(state.insights);
      setState((current) =>
        current.kind === 'ready'
          ? {
              ...current,
              watchlistBusy: false,
              watchlistStatus: changed
                ? { kind: shouldRemove ? 'not-saved' : 'saved' }
                : { kind: 'unavailable', reason: 'storage' },
            }
          : current,
      );
    } catch {
      setState((current) =>
        current.kind === 'ready'
          ? {
              ...current,
              watchlistBusy: false,
              watchlistStatus: { kind: 'unavailable', reason: 'storage' },
            }
          : current,
      );
    }
  }, [state]);

  useEffect(() => {
    void readInsights();
  }, [readInsights]);

  const watchlistAction =
    state.kind === 'ready'
      ? {
          jobId: normalizedJobId(state.insights),
          status: state.watchlistStatus,
          busy: state.watchlistBusy,
          onToggle: toggleWatchlist,
        }
      : undefined;

  return (
    <main className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <TopNav themeMode={mode} onToggleTheme={cycleTheme} watchlistAction={watchlistAction} />
      {state.kind === 'loading' && <LoadingState />}
      {(state.kind === 'empty' || state.kind === 'error') && (
        <EmptyState
          {...(state.kind === 'empty'
            ? EMPTY_COPY[state.reason]
            : { title: 'Insights unavailable', copy: state.message, tone: 'error' as const })}
          isRetrying={isCheckingTab}
          onRetry={readInsights}
        />
      )}
      {state.kind === 'ready' && (
        <AvailableState
          insights={state.insights}
          personalization={state.personalization}
          history={state.history}
          historyFallback={state.historyFallback}
          watchlistStatus={state.watchlistStatus}
        />
      )}
    </main>
  );
}

export default App;
