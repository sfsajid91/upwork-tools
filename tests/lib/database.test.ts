import { describe, expect, test } from 'bun:test';
import {
  appendJobSnapshotIfChanged,
  clearAllLocalData,
  clearHistory,
  DATABASE_STORES,
  enforceHistoryRetention,
  getApplication,
  getJob,
  getLatestJobCapture,
  getWatchlist,
  listApplications,
  listJobSnapshots,
  mergeApplication,
  openDatabase,
  putApplication,
  putJob,
  putJobSnapshot,
  putLatestJobCapture,
  putWatchlist,
  runTransaction,
} from '../../src/lib/database';
import { requestResult } from '../../src/lib/database-core';
import { day, fakeIndexedDB, latestInsights, snapshot } from './database.test-support';

describe('database retention', () => {
  test('deletes records older than 90 days but keeps the exact boundary', async () => {
    const now = Date.now();
    const originalNow = Date.now;
    Date.now = () => now;
    try {
      const boundary = now - 90 * day;
      await putJobSnapshot(snapshot('job-1', boundary - 1));
      await putJobSnapshot(snapshot('job-1', boundary));
      await putJobSnapshot(snapshot('job-1', now));
      await enforceHistoryRetention(now);

      expect((await listJobSnapshots('job-1')).map((record) => record.capturedAt)).toEqual([
        boundary,
        now,
      ]);
    } finally {
      Date.now = originalNow;
    }
  });

  test('keeps only the 100 newest snapshots for each job', async () => {
    const now = Date.now();
    for (let index = 0; index < 101; index += 1) {
      await putJobSnapshot(snapshot('job-1', now - index * 1_000, index));
      await putJobSnapshot(snapshot('job-2', now - index * 1_000, index + 1_000));
    }
    const snapshots = await listJobSnapshots('job-1');
    const otherJobSnapshots = await listJobSnapshots('job-2');
    expect(snapshots).toHaveLength(100);
    expect(otherJobSnapshots).toHaveLength(100);
    expect(snapshots[0]?.applicants).toBe(99);
    expect(snapshots.at(-1)?.applicants).toBe(0);
    expect(otherJobSnapshots[0]?.applicants).toBe(1_099);
    expect(otherJobSnapshots.at(-1)?.applicants).toBe(1_000);
  });

  test('retains newer records when enforcing the cap', async () => {
    const now = Date.now();
    for (let index = 0; index < 100; index += 1) {
      await putJobSnapshot(snapshot('job-1', now - (index + 1) * 1_000, index));
    }
    await putJobSnapshot(snapshot('job-1', now + day, 999));
    await enforceHistoryRetention(now);

    const snapshots = await listJobSnapshots('job-1');
    expect(snapshots).toHaveLength(100);
    expect(snapshots.at(-1)?.applicants).toBe(999);
    expect(snapshots.some((record) => record.applicants === 999)).toBe(true);
  });

  test('preserves append dedup and callback behavior', async () => {
    const now = Date.now();
    let callbackCalls = 0;
    expect(
      await appendJobSnapshotIfChanged(snapshot('job-1', now), 60_000, () => {
        callbackCalls += 1;
        return true;
      }),
    ).not.toBeNull();
    expect(
      await appendJobSnapshotIfChanged(snapshot('job-1', now + 1), 60_000, () => {
        callbackCalls += 1;
        return true;
      }),
    ).toBeNull();
    expect(callbackCalls).toBe(2);
  });
  test('rejects invalid snapshot timestamps before writing', async () => {
    const invalidTimes = [
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
      0,
      -1,
      1.5,
    ];
    for (const capturedAt of invalidTimes) {
      expect(await putJobSnapshot(snapshot('job-invalid', capturedAt))).toBeNull();
      expect(await appendJobSnapshotIfChanged(snapshot('job-invalid', capturedAt))).toBeNull();
    }
    expect(await listJobSnapshots('job-invalid')).toEqual([]);
    expect(await putJobSnapshot(snapshot('job-valid', 1))).not.toBeNull();
    expect(await appendJobSnapshotIfChanged(snapshot('job-valid', 2))).not.toBeNull();
  });
  test('retention removes legacy-invalid snapshot rows in one cursor pass', async () => {
    const now = Date.now();
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 1_001, {
      ...snapshot('job-legacy', now),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 1_002, {
      ...snapshot('job-legacy', 0),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 1_003, {
      ...snapshot('', now),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 1_004, {
      ...snapshot('job-legacy', Number.NaN),
    });

    expect(await enforceHistoryRetention(now)).toBe(true);
    expect((await listJobSnapshots('job-legacy')).map((record) => record.capturedAt)).toEqual([
      now,
    ]);
  });

  test('writes and reads the latest complete capture by normalized job ID', async () => {
    const record = {
      jobId: '~job-latest',
      capturedAt: Date.now(),
      insights: latestInsights,
    };
    expect(await putLatestJobCapture(record)).toBe(true);
    expect(await getLatestJobCapture('~job-latest')).toEqual({
      ...record,
      jobId: 'job-latest',
    });
  });

  test('rejects invalid latest captures and expires old records', async () => {
    expect(
      await putLatestJobCapture({
        jobId: '',
        capturedAt: Date.now(),
        insights: latestInsights,
      }),
    ).toBe(false);
    expect(
      await putLatestJobCapture({
        jobId: 'job-latest',
        capturedAt: Number.NaN,
        insights: latestInsights,
      }),
    ).toBe(false);
    expect(
      await putLatestJobCapture({
        jobId: 'job-other',
        capturedAt: Date.now(),
        insights: latestInsights,
      }),
    ).toBe(false);

    const old = Date.now() - 90 * day - 1;
    expect(
      await putLatestJobCapture({
        jobId: 'job-latest',
        capturedAt: old,
        insights: latestInsights,
      }),
    ).toBe(true);
    expect(await getLatestJobCapture('job-latest')).toBeNull();
  });
  test('rejects non-positive and fractional latest capture timestamps', async () => {
    for (const capturedAt of [Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, 0, -1, 1.5]) {
      expect(
        await putLatestJobCapture({
          jobId: 'job-latest',
          capturedAt,
          insights: latestInsights,
        }),
      ).toBe(false);
    }
    expect(await getLatestJobCapture('job-latest')).toBeNull();
  });

  test('honors latest capture write guards inside the transaction', async () => {
    let allowWrite = false;
    const record = {
      jobId: 'job-latest',
      capturedAt: Date.now(),
      insights: latestInsights,
    };

    expect(await putLatestJobCapture(record, () => allowWrite)).toBe(false);
    expect(await getLatestJobCapture('job-latest')).toBeNull();
    allowWrite = true;
    expect(await putLatestJobCapture(record, () => allowWrite)).toBe(true);
    expect(await getLatestJobCapture('job-latest')).not.toBeNull();
  });
  test('does not overwrite an authenticated job with a visitor record', async () => {
    const authenticated = {
      jobId: 'job-persist',
      job: { ...latestInsights.job, id: 'job-persist' },
      client: latestInsights.client,
      viewerMode: 'authenticated' as const,
    };
    const visitor = { ...authenticated, viewerMode: 'visitor' as const };

    expect(await putJob(authenticated)).toBe(true);
    expect(await putJob(visitor)).toBe(false);
    expect(await getJob('job-persist')).toEqual(authenticated);
  });

  test('snapshot writes prune only their own job and leave unrelated jobs for retention sweeps', async () => {
    const now = Date.now();
    const expiredAt = now - 90 * day - 10;
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 2_001, {
      ...snapshot('job-other', expiredAt),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 2_002, {
      ...snapshot('job-target', expiredAt),
    });

    expect(await appendJobSnapshotIfChanged(snapshot('job-target', now, 5))).not.toBeNull();

    expect((await listJobSnapshots('job-target')).map((record) => record.capturedAt)).toEqual([
      now,
    ]);
    expect((await listJobSnapshots('job-other')).map((record) => record.capturedAt)).toEqual([
      expiredAt,
    ]);

    expect(await enforceHistoryRetention(now)).toBe(true);
    expect(await listJobSnapshots('job-other')).toEqual([]);
  });

  test('uses capturedAt key range in enforceHistoryRetention when IDBKeyRange is available and still cleans invalid and over-cap rows', async () => {
    const now = Date.now();
    const boundary = now - 90 * day;
    const globals = globalThis as typeof globalThis & { IDBKeyRange?: unknown };
    const hadKeyRange = 'IDBKeyRange' in globals;
    const previousKeyRange = globals.IDBKeyRange;
    const upperBoundCalls: Array<{ upper: IDBValidKey; open: boolean }> = [];

    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 3_001, {
      ...snapshot('job-range', boundary - 1),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 3_002, {
      ...snapshot('job-range', boundary),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 3_003, {
      ...snapshot('job-range', now),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 3_004, {
      ...snapshot('job-range', Number.NaN),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 3_005, {
      ...snapshot('job-range', 0),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 3_006, {
      ...snapshot('', now),
    });
    fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 3_007, {
      ...snapshot('job-range', 1.5),
    });
    for (let index = 0; index < 102; index += 1) {
      fakeIndexedDB.seed(DATABASE_STORES.jobSnapshots, 4_000 + index, {
        ...snapshot('job-over-cap', now - index * 1_000, index),
      });
    }

    globals.IDBKeyRange = {
      upperBound(upper: IDBValidKey, open = false): IDBKeyRange {
        upperBoundCalls.push({ upper, open });
        return {
          lower: undefined,
          lowerOpen: false,
          upper,
          upperOpen: open,
          includes: () => false,
        };
      },
    } as unknown as typeof IDBKeyRange;
    try {
      expect(await enforceHistoryRetention(now)).toBe(true);
      expect(upperBoundCalls).toEqual([{ upper: boundary, open: true }]);
      expect((await listJobSnapshots('job-range')).map((record) => record.capturedAt)).toEqual([
        boundary,
        now,
      ]);

      const cappedSnapshots = await listJobSnapshots('job-over-cap');
      expect(cappedSnapshots).toHaveLength(100);
      expect(cappedSnapshots[0]?.applicants).toBe(99);
      expect(cappedSnapshots.at(-1)?.applicants).toBe(0);

      const allRemaining = await runTransaction(
        DATABASE_STORES.jobSnapshots,
        'readonly',
        (transaction) =>
          requestResult<Array<Record<string, unknown>>>(
            transaction.objectStore(DATABASE_STORES.jobSnapshots).getAll(),
          ),
      );
      expect(allRemaining).toHaveLength(102);
      expect(allRemaining?.some((record) => record.jobId === '')).toBe(false);
    } finally {
      if (hadKeyRange) globals.IDBKeyRange = previousKeyRange;
      else Reflect.deleteProperty(globals, 'IDBKeyRange');
    }
  });

  test('putLatestJobCapture writes without sweeping unrelated expired captures until retention runs', async () => {
    const now = Date.now();
    const expiredAt = now - 90 * day - 5;
    const expiredInsights = {
      ...latestInsights,
      job: { ...latestInsights.job, id: 'job-expired' },
    };
    fakeIndexedDB.seed(DATABASE_STORES.latestCaptures, 'job-expired', {
      jobId: 'job-expired',
      capturedAt: expiredAt,
      insights: expiredInsights,
    });

    expect(
      await putLatestJobCapture({
        jobId: 'job-latest',
        capturedAt: now,
        insights: latestInsights,
      }),
    ).toBe(true);

    // Expired captures are still hidden on read and removed when retention runs.
    expect(await getLatestJobCapture('job-expired')).toBeNull();
    expect(await getLatestJobCapture('job-latest')).not.toBeNull();
    expect(await enforceHistoryRetention(now)).toBe(true);
    expect(await getLatestJobCapture('job-expired')).toBeNull();
    expect(await getLatestJobCapture('job-latest')).not.toBeNull();
  });
});

describe('database clear APIs', () => {
  test('clearHistory removes jobs, snapshots, applications, and watchlist', async () => {
    await putJob({ jobId: 'job-1', job: {} as never, client: {} as never });
    await putJobSnapshot(snapshot('job-1', Date.now()));
    await putApplication({
      jobId: 'job-1',
      state: null,
      viewedAt: null,
      appliedAt: null,
      interviewedAt: null,
      hiredAt: null,
    });
    await putWatchlist({
      jobId: 'job-1',
      job: {} as never,
      latestSnapshotId: null,
      savedAt: Date.now(),
    });
    await putLatestJobCapture({
      jobId: 'job-latest',
      capturedAt: Date.now(),
      insights: latestInsights,
    });

    expect(await clearHistory()).toBe(true);
    expect(await clearHistory()).toBe(true);
    expect(await getJob('job-1')).toBeNull();
    expect(await getLatestJobCapture('job-latest')).toBeNull();
    expect(await listJobSnapshots('job-1')).toEqual([]);
    expect(await getApplication('job-1')).toBeNull();
    expect(await getWatchlist('job-1')).toBeNull();
  });

  test('merges application captures monotonically and honors write guards', async () => {
    await putApplication({
      jobId: 'job-1',
      state: 'applied',
      viewedAt: 1,
      appliedAt: 2,
      interviewedAt: null,
      hiredAt: null,
    });

    expect(
      await mergeApplication({
        jobId: 'job-1',
        state: null,
        viewedAt: 3,
        appliedAt: null,
        interviewedAt: null,
        hiredAt: null,
      }),
    ).toBe(true);
    expect(await getApplication('job-1')).toMatchObject({
      state: 'applied',
      viewedAt: 3,
      appliedAt: 2,
    });

    expect(
      await putApplication(
        {
          jobId: 'job-1',
          state: 'hired',
          viewedAt: 4,
          appliedAt: 4,
          interviewedAt: null,
          hiredAt: 4,
        },

        () => false,
      ),
    ).toBe(false);
    expect((await getApplication('job-1'))?.state).toBe('applied');
    await putApplication({
      jobId: 'job-2',
      state: 'invited',
      viewedAt: 5,
      appliedAt: null,
      interviewedAt: null,
      hiredAt: null,
    });
    expect((await listApplications()).map(({ jobId }) => jobId).sort()).toEqual(['job-1', 'job-2']);
  });
  test('rejects invalid application timestamps before writing', async () => {
    const valid = {
      jobId: 'job-invalid',
      state: null,
      viewedAt: 1,
      appliedAt: 2,
      interviewedAt: 3,
      hiredAt: 4,
    };
    for (const field of ['viewedAt', 'appliedAt', 'interviewedAt', 'hiredAt'] as const) {
      for (const value of [0, -1, 1.5, Number.NaN]) {
        const invalid = { ...valid, [field]: value };
        expect(await putApplication(invalid)).toBe(false);
        expect(await mergeApplication(invalid)).toBe(false);
      }
    }
    expect(await getApplication('job-invalid')).toBeNull();
  });

  test('degrades safely when IndexedDB is unavailable', async () => {
    const database = await openDatabase();
    database?.close();
    const original = (globalThis as typeof globalThis & { indexedDB?: IDBFactory }).indexedDB;
    Reflect.deleteProperty(globalThis, 'indexedDB');
    expect(await clearHistory()).toBe(false);
    expect(await clearAllLocalData()).toBe(false);
    (globalThis as typeof globalThis & { indexedDB?: IDBFactory }).indexedDB = original;
  });
});
