import { describe, expect, test } from 'bun:test';
import { LEGACY_THEME_KEY, THEME_CACHE_KEY } from '../../src/lib/settings';
import { applyInitialTheme, getStoredTheme, resolveIsDark } from '../../src/lib/theme';

interface BootFixture {
  classes: Set<string>;
  storage: Map<string, string>;
  restore(): void;
}

function installBootEnvironment(options: {
  initialClasses?: readonly string[];
  systemPrefersDark?: boolean;
}): BootFixture {
  const previousDocument: unknown = Reflect.get(globalThis, 'document');
  const previousLocalStorage: unknown = Reflect.get(globalThis, 'localStorage');
  const previousWindow: unknown = Reflect.get(globalThis, 'window');
  const classes = new Set<string>(options.initialClasses ?? []);
  const storage = new Map<string, string>();
  const systemPrefersDark = options.systemPrefersDark ?? false;

  const mockDocument = {
    documentElement: {
      classList: {
        add(token: string) {
          classes.add(token);
        },
        remove(token: string) {
          classes.delete(token);
        },
      },
    },
  };
  const mockWindow = {
    matchMedia: (query: string) => ({
      matches: query === '(prefers-color-scheme: dark)' ? systemPrefersDark : false,
    }),
  };
  const mockStorage: Storage = {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => {
      storage.set(key, value);
    },
    removeItem: (key) => {
      storage.delete(key);
    },
    clear: () => storage.clear(),
    key: (index) => [...storage.keys()][index] ?? null,
    get length() {
      return storage.size;
    },
  };

  Reflect.set(globalThis, 'document', mockDocument);
  Reflect.set(globalThis, 'window', mockWindow);
  Reflect.set(globalThis, 'localStorage', mockStorage);

  return {
    classes,
    storage,
    restore() {
      if (previousDocument === undefined) Reflect.deleteProperty(globalThis, 'document');
      else Reflect.set(globalThis, 'document', previousDocument);
      if (previousLocalStorage === undefined) Reflect.deleteProperty(globalThis, 'localStorage');
      else Reflect.set(globalThis, 'localStorage', previousLocalStorage);
      if (previousWindow === undefined) Reflect.deleteProperty(globalThis, 'window');
      else Reflect.set(globalThis, 'window', previousWindow);
    },
  };
}

describe('theme resolution', () => {
  test('resolves explicit dark mode regardless of system setting', () => {
    expect(resolveIsDark('dark', false)).toBe(true);
    expect(resolveIsDark('dark', true)).toBe(true);
  });

  test('resolves explicit light mode regardless of system setting', () => {
    expect(resolveIsDark('light', false)).toBe(false);
    expect(resolveIsDark('light', true)).toBe(false);
  });

  test('resolves system mode using system preference', () => {
    expect(resolveIsDark('system', false)).toBe(false);
    expect(resolveIsDark('system', true)).toBe(true);
  });
});

describe('synchronous theme boot', () => {
  test('prefers synchronous cache over legacy key and falls back cleanly', () => {
    const fixture = installBootEnvironment({});
    try {
      expect(getStoredTheme()).toBe('system');

      fixture.storage.set(LEGACY_THEME_KEY, 'light');
      expect(getStoredTheme()).toBe('light');

      fixture.storage.set(THEME_CACHE_KEY, 'dark');
      expect(getStoredTheme()).toBe('dark');

      fixture.storage.set(THEME_CACHE_KEY, 'invalid');
      expect(getStoredTheme()).toBe('light');
    } finally {
      fixture.restore();
    }
  });

  test('applyInitialTheme sets .dark synchronously from cached theme before React mounts', () => {
    const fixture = installBootEnvironment({ systemPrefersDark: false });
    fixture.storage.set(THEME_CACHE_KEY, 'dark');
    try {
      applyInitialTheme();
      expect(fixture.classes.has('dark')).toBe(true);
    } finally {
      fixture.restore();
    }
  });

  test('applyInitialTheme removes .dark synchronously when cached theme is light', () => {
    const fixture = installBootEnvironment({
      initialClasses: ['dark'],
      systemPrefersDark: true,
    });
    fixture.storage.set(THEME_CACHE_KEY, 'light');
    try {
      applyInitialTheme();
      expect(fixture.classes.has('dark')).toBe(false);
    } finally {
      fixture.restore();
    }
  });

  test('applyInitialTheme respects system preference when cached theme is system or absent', () => {
    const darkSystem = installBootEnvironment({ systemPrefersDark: true });
    try {
      applyInitialTheme();
      expect(darkSystem.classes.has('dark')).toBe(true);
    } finally {
      darkSystem.restore();
    }

    const lightSystem = installBootEnvironment({
      initialClasses: ['dark'],
      systemPrefersDark: false,
    });
    lightSystem.storage.set(THEME_CACHE_KEY, 'system');
    try {
      applyInitialTheme();
      expect(lightSystem.classes.has('dark')).toBe(false);
    } finally {
      lightSystem.restore();
    }
  });

  test('applyInitialTheme falls back to legacy theme when synchronous cache is empty', () => {
    const fixture = installBootEnvironment({ systemPrefersDark: false });
    fixture.storage.set(LEGACY_THEME_KEY, 'dark');
    try {
      applyInitialTheme();
      expect(fixture.classes.has('dark')).toBe(true);
    } finally {
      fixture.restore();
    }
  });
});
