import { describe, expect, test } from 'bun:test';
import {
  mergePopupReadResult,
  readPopupInsights,
  readWatchlistStatus,
  type ViewState,
} from '../../../src/entrypoints/popup/App';
import { normalizeJobInsights } from '../../../src/lib/insights';
import { GET_JOB_HISTORY, GET_JOB_INSIGHTS } from '../../../src/lib/protocol';
import type { UserProfile } from '../../../src/lib/storage';
import { historyFixture, samplePayload } from './InsightsView.test-support';

function createDeferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe('popup startup reads', () => {
  for (const [url, reason] of [
    ['https://www.upwork.com/nx/search/jobs/', 'not-job'],
    ['https://www.upwork.com/jobs/~job-1', 'no-capture'],
    [undefined, 'no-capture'],
  ] as const) {
    test(`explains missing insights for ${url ?? 'a tab without a visible URL'}`, async () => {
      const result = await readPopupInsights({
        queryActiveTab: async () => ({ id: 7, url }),
        sendMessage: async () => null,
        readProfile: async () => null,
        readPortfolio: async () => [],
      });

      expect(result).toEqual({ kind: 'empty', reason });
    });
  }

  test('shows a recovery message for an unreadable response instead of an empty state', async () => {
    const result = await readPopupInsights({
      queryActiveTab: async () => ({ id: 7, url: 'https://www.upwork.com/jobs/~job-1' }),
      sendMessage: async () => ({ capture: 'unreadable' }),
      readProfile: async () => null,
      readPortfolio: async () => [],
    });

    if (result.kind !== 'error') throw new Error('Expected a read error');
    expect(result.message).toContain('Check again');
  });

  test('parallelizes profile/portfolio reads with tab query and starts history/watchlist before personalization resolves', async () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const events: string[] = [];
    const tabDeferred = createDeferred<{ id?: number } | undefined>();
    const profileDeferred = createDeferred<UserProfile | null>();
    const portfolioDeferred =
      createDeferred<
        Array<{ title: string; skills: string[]; tags: string[]; url: string | null }>
      >();

    let readySnapshot: Extract<ViewState, { kind: 'ready' }> | null = null;
    const readPromise = readPopupInsights({
      queryActiveTab: () => {
        events.push('queryActiveTab:start');
        return tabDeferred.promise;
      },
      readProfile: () => {
        events.push('readProfile:start');
        return profileDeferred.promise;
      },
      readPortfolio: () => {
        events.push('readPortfolio:start');
        return portfolioDeferred.promise;
      },
      readWatchlist: async () => {
        events.push('readWatchlist:start');
        return { kind: 'saved' };
      },
      sendMessage: async (message) => {
        if (message.type === GET_JOB_INSIGHTS) {
          events.push('GET_JOB_INSIGHTS');
          return insights;
        }
        if (message.type === GET_JOB_HISTORY) {
          events.push('GET_JOB_HISTORY:start');
          return historyFixture;
        }
        return null;
      },
      onInsightsReady: (state) => {
        events.push('onInsightsReady');
        readySnapshot = state;
      },
    });

    expect(events).toContain('readProfile:start');
    expect(events).toContain('readPortfolio:start');
    expect(events).toContain('queryActiveTab:start');

    tabDeferred.resolve({ id: 7 });
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(events).toContain('GET_JOB_INSIGHTS');
    expect(events).toContain('readWatchlist:start');
    expect(events).toContain('GET_JOB_HISTORY:start');
    expect(readySnapshot).toBeNull();

    profileDeferred.resolve({
      hourlyRate: 75,
      skills: ['Cloudflare'],
      preferences: {},
    });
    portfolioDeferred.resolve([]);

    const result = await readPromise;
    expect(result.kind).toBe('ready');
    if (result.kind !== 'ready') return;
    expect(result.personalization.fallbackHourlyRate).toBe(75);
    expect(result.watchlistStatus).toEqual({ kind: 'saved' });
    expect(result.history?.jobId).toBe('job-1');
    expect(readySnapshot).not.toBeNull();
    expect(
      (readySnapshot as Extract<ViewState, { kind: 'ready' }> | null)?.watchlistStatus,
    ).toEqual({
      kind: 'saved',
    });
  });

  test('preserves watchlist mutations when history resolves later', () => {
    const current = {
      kind: 'ready',
      watchlistStatus: { kind: 'saved' },
      watchlistBusy: true,
    } as unknown as ViewState;
    const historyResult = {
      kind: 'ready',
      watchlistStatus: { kind: 'not-saved' },
      watchlistBusy: false,
    } as unknown as Exclude<ViewState, { kind: 'loading' }>;

    expect(mergePopupReadResult(current, historyResult)).toMatchObject({
      kind: 'ready',
      watchlistStatus: { kind: 'saved' },
      watchlistBusy: true,
    });
  });

  test('reports missing-id watchlist status when job has no normalized ID', async () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const status = await readWatchlistStatus({
      ...insights,
      job: { ...insights.job, id: '   ' },
    });
    expect(status).toEqual({ kind: 'unavailable', reason: 'missing-id' });
  });
});
