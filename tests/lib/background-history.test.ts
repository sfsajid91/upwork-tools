import { afterAll, afterEach, beforeEach, describe, expect, test } from 'bun:test';
import {
  createJobHistoryReader,
  RETENTION_SWEEP_INTERVAL_MS,
} from '../../src/lib/background-history';
import {
  clearAllLocalData,
  openDatabase,
  putApplication,
  putJobSnapshot,
} from '../../src/lib/database';
import { type JobInsights, normalizeJobInsights } from '../../src/lib/insights';
import type { JobSnapshotRecord } from '../../src/lib/storage';

type StoreData = {
  keyPath: string;
  autoIncrement?: boolean;
  nextKey: number;
  records: Map<IDBValidKey, Record<string, unknown>>;
  indexes: string[];
};

class FakeRequest<T = unknown> {
  result!: T;
  error: Error | null = null;
  onsuccess: ((event: unknown) => void) | null = null;
  onerror: ((event: unknown) => void) | null = null;
  onupgradeneeded: ((event: unknown) => void) | null = null;
}

class FakeTransaction {
  oncomplete: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onabort: (() => void) | null = null;
  private pending = 0;

  constructor(private readonly database: FakeDatabase) {}

  objectStore(name: string): FakeObjectStore {
    const store = this.database.stores.get(name);
    if (!store) throw new Error(`Missing store: ${name}`);
    return new FakeObjectStore(this, store);
  }

  request<T>(operation: () => T): FakeRequest<T> {
    const request = new FakeRequest<T>();
    this.pending += 1;
    queueMicrotask(() => {
      try {
        request.result = operation();
        request.onsuccess?.({});
      } catch (error) {
        request.error = error instanceof Error ? error : new Error(String(error));
        request.onerror?.({});
        this.onerror?.();
      } finally {
        this.pending -= 1;
        if (this.pending === 0) {
          queueMicrotask(() => queueMicrotask(() => this.oncomplete?.()));
        }
      }
    });
    return request;
  }
}

class FakeObjectStore {
  readonly indexNames: { contains: (name: string) => boolean };

  constructor(
    private readonly transaction: FakeTransaction,
    private readonly data: StoreData,
  ) {
    this.indexNames = { contains: (name) => data.indexes.includes(name) };
  }

  createIndex(name: string): void {
    if (!this.data.indexes.includes(name)) this.data.indexes.push(name);
  }

  add(value: Record<string, unknown>): FakeRequest<IDBValidKey> {
    return this.transaction.request<IDBValidKey>(() => {
      const key = this.data.autoIncrement
        ? this.data.nextKey++
        : (value[this.data.keyPath] as IDBValidKey);
      const stored = this.data.autoIncrement
        ? { ...value, [this.data.keyPath]: key }
        : { ...value };
      this.data.records.set(key, stored);
      return key;
    });
  }

  put(value: Record<string, unknown>): FakeRequest<IDBValidKey> {
    return this.transaction.request<IDBValidKey>(() => {
      const key = value[this.data.keyPath] as IDBValidKey;
      this.data.records.set(key, { ...value });
      return key;
    });
  }

  getAll(): FakeRequest<Record<string, unknown>[]> {
    return this.transaction.request(() =>
      [...this.data.records.values()].map((value) => ({ ...value })),
    );
  }

  clear(): FakeRequest<undefined> {
    return this.transaction.request(() => {
      this.data.records.clear();
      return undefined;
    });
  }

  delete(key: IDBValidKey): FakeRequest<undefined> {
    return this.transaction.request(() => {
      this.data.records.delete(key);
      return undefined;
    });
  }

  index(name: string): FakeIndex {
    if (!this.data.indexes.includes(name)) throw new Error(`Missing index: ${name}`);
    return new FakeIndex(this.transaction, this.data, name);
  }
}

class FakeIndex {
  constructor(
    private readonly transaction: FakeTransaction,
    private readonly data: StoreData,
    private readonly keyPath: string,
  ) {}

  getAll(query: IDBValidKey): FakeRequest<Record<string, unknown>[]> {
    return this.transaction.request(() =>
      [...this.data.records.values()]
        .filter((record) => record[this.keyPath] === query)
        .map((record) => ({ ...record })),
    );
  }

  openCursor(query?: IDBValidKey): FakeRequest<IDBCursorWithValue | null> {
    const entries = [...this.data.records.entries()].filter(
      ([, record]) => query === undefined || record[this.keyPath] === query,
    );
    let cursorIndex = 0;
    let request!: FakeRequest<IDBCursorWithValue | null>;
    const makeCursor = (): IDBCursorWithValue | null => {
      const entry = entries[cursorIndex];
      if (!entry) return null;
      const [key, value] = entry;
      return {
        value: { ...value },
        primaryKey: key,
        continue: () => {
          cursorIndex += 1;
          this.transaction.request(() => {
            request.result = makeCursor();
            request.onsuccess?.({});
            return undefined;
          });
        },
        delete: () =>
          this.transaction.request(() => {
            this.data.records.delete(key);
            return undefined;
          }),
      } as unknown as IDBCursorWithValue;
    };
    request = this.transaction.request(makeCursor);
    return request;
  }
}

class FakeDatabase {
  readonly stores = new Map<string, StoreData>();
  readonly objectStoreNames = { contains: (name: string) => this.stores.has(name) };
  onversionchange: (() => void) | null = null;

  createObjectStore(
    name: string,
    options: { keyPath: string; autoIncrement?: boolean },
  ): FakeObjectStore {
    const data: StoreData = { ...options, nextKey: 1, records: new Map(), indexes: [] };
    this.stores.set(name, data);
    return new FakeObjectStore(new FakeTransaction(this), data);
  }

  transaction(stores: string | string[]): FakeTransaction {
    const names = Array.isArray(stores) ? stores : [stores];
    for (const name of names) if (!this.stores.has(name)) throw new Error(`Missing store: ${name}`);
    return new FakeTransaction(this);
  }

  close(): void {}
}

class FakeIndexedDB {
  private readonly database = new FakeDatabase();

  open(): FakeRequest<FakeDatabase> {
    const request = new FakeRequest<FakeDatabase>();
    queueMicrotask(() => {
      request.result = this.database;
      request.onupgradeneeded?.({ target: request });
      request.onsuccess?.({});
    });
    return request;
  }
}

const sampleInsights = normalizeJobInsights({
  data: {
    jobAuthDetails: {
      opening: {
        job: { info: { id: 'job-latest' }, clientActivity: {} },
      },
    },
  },
}) as JobInsights;

const makeSnapshot = (jobId: string, capturedAt: number, applicants = 1): JobSnapshotRecord => ({
  jobId,
  applicants,
  interviewed: 2,
  hired: 0,
  positions: 1,
  capturedAt,
});

const fakeIndexedDB = new FakeIndexedDB();
const testGlobals = globalThis as typeof globalThis & { indexedDB?: IDBFactory };
let previousIndexedDB: IDBFactory | undefined;
let hadIndexedDB = false;

beforeEach(async () => {
  hadIndexedDB = 'indexedDB' in testGlobals;
  previousIndexedDB = testGlobals.indexedDB;
  testGlobals.indexedDB = fakeIndexedDB as unknown as IDBFactory;
  expect(await clearAllLocalData()).toBe(true);
});

afterEach(() => {
  if (hadIndexedDB && previousIndexedDB) testGlobals.indexedDB = previousIndexedDB;
  else Reflect.deleteProperty(testGlobals, 'indexedDB');
});

afterAll(async () => {
  const database = await openDatabase();
  database?.close();
});

describe('background history reader', () => {
  test('throttles retention sweeps to once per interval and keeps popup reads read-only in between', async () => {
    let clock = 1_700_000_000_000;
    let sweepCalls = 0;
    const readJobHistory = createJobHistoryReader({
      getTabState: () => ({ generation: 1, removed: false }),
      currentTabJobId: async () => 'job-latest',
      readVerifiedSession: async () => sampleInsights,
      now: () => clock,
      sweepRetention: async () => {
        sweepCalls += 1;
        return true;
      },
    });

    await putJobSnapshot(makeSnapshot('job-latest', Date.now(), 5));

    const first = await readJobHistory(1, 'job-latest');
    await Promise.resolve();
    expect(first?.summary?.latestApplicants).toBe(5);
    expect(sweepCalls).toBe(0);

    clock += RETENTION_SWEEP_INTERVAL_MS - 1;
    await readJobHistory(1, 'job-latest');
    await Promise.resolve();
    expect(sweepCalls).toBe(0);

    clock += 1;
    await readJobHistory(1, 'job-latest');
    await Promise.resolve();
    expect(sweepCalls).toBe(1);

    clock += 60_000;
    await readJobHistory(1, 'job-latest');
    await Promise.resolve();
    expect(sweepCalls).toBe(1);
  });

  test('reads snapshots, verified session, and applications concurrently', async () => {
    const now = Date.now();
    await putJobSnapshot(makeSnapshot('job-latest', now - 10 * 60_000, 4));
    await putJobSnapshot(makeSnapshot('job-latest', now, 9));
    await putApplication({
      jobId: 'job-latest',
      state: 'applied',
      viewedAt: now - 10 * 60_000,
      appliedAt: now,
      interviewedAt: null,
      hiredAt: null,
    });

    let sessionStarted = false;
    const sessionGate = Promise.withResolvers<void>();
    const readJobHistory = createJobHistoryReader({
      getTabState: () => ({ generation: 1, removed: false }),
      currentTabJobId: async () => 'job-latest',
      readVerifiedSession: async () => {
        sessionStarted = true;
        await sessionGate.promise;
        return sampleInsights;
      },
      sweepRetention: async () => true,
    });

    const pending = readJobHistory(1, '~job-latest');
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(sessionStarted).toBe(true);
    sessionGate.resolve();

    const response = await pending;
    expect(response).not.toBeNull();
    expect(response?.jobId).toBe('job-latest');
    expect(response?.summary?.snapshotCount).toBe(2);
    expect(response?.summary?.latestApplicants).toBe(9);
    expect(response?.summary?.firstSeenDelta).toBe(5);
    expect(response?.conversion.applications).toBe(1);
  });

  test('returns null without scheduling retention when the tab state is invalidated', async () => {
    const state = { generation: 1, removed: false };
    let sweepCalls = 0;
    const readJobHistory = createJobHistoryReader({
      getTabState: () => state,
      currentTabJobId: async () => {
        state.generation += 1;
        return 'job-latest';
      },
      readVerifiedSession: async () => sampleInsights,
      now: () => Date.now() + RETENTION_SWEEP_INTERVAL_MS * 2,
      sweepRetention: async () => {
        sweepCalls += 1;
        return true;
      },
    });

    expect(await readJobHistory(1, 'job-latest')).toBeNull();
    await Promise.resolve();
    expect(sweepCalls).toBe(0);
  });
});
