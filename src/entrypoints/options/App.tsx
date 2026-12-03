import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { browser } from 'wxt/browser';
import { clearAllLocalData } from '../../lib/database';
import { createPortfolio, removePortfolio, updatePortfolio } from '../../lib/portfolio';
import { isPortfolioEntry, isUserProfile, setUserProfile } from '../../lib/settings';
import type { PortfolioEntry, UserProfile, WatchlistRecord } from '../../lib/storage';
import { useTheme } from '../../lib/theme';
import { listWatchlistedJobs, removeWatchlistedJob } from '../../lib/watchlist';
import { SettingsContent } from './SettingsContent';

type Status = { tone: 'success' | 'error'; message: string } | null;
type PortfolioDraft = { title: string; skills: string; tags: string; url: string };

const EMPTY_DRAFT: PortfolioDraft = { title: '', skills: '', tags: '', url: '' };

export function isSettingsProfile(value: unknown): value is UserProfile {
  return isUserProfile(value) && (value.hourlyRate === null || value.hourlyRate >= 0);
}

export function isHttpPortfolioUrl(url: string | null): boolean {
  if (url === null) return true;
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname.length > 0 && (parsed.protocol === 'http:' || parsed.protocol === 'https:')
    );
  } catch {
    return false;
  }
}

export function isSettingsPortfolioEntry(value: unknown): value is PortfolioEntry {
  return (
    isPortfolioEntry(value) &&
    value.title.trim().length > 0 &&
    value.skills.every((skill) => skill.trim().length > 0) &&
    value.tags.every((tag) => tag.trim().length > 0) &&
    isHttpPortfolioUrl(value.url)
  );
}

type LocalStorageArea = { get(keys: string | string[]): Promise<Record<string, unknown>> };

async function readSettingsData(): Promise<{
  profile: UserProfile | null;
  portfolio: PortfolioEntry[];
}> {
  const area = (browser as unknown as { storage?: { local?: LocalStorageArea } }).storage?.local;
  if (!area) throw new Error('Local storage is unavailable');
  const values = await area.get(['userProfile', 'portfolio']);
  const storedPortfolio = values.portfolio;
  return {
    profile: isSettingsProfile(values.userProfile) ? values.userProfile : null,
    portfolio:
      Array.isArray(storedPortfolio) && storedPortfolio.every(isSettingsPortfolioEntry)
        ? storedPortfolio.map((entry) => ({
            ...entry,
            skills: [...entry.skills],
            tags: [...entry.tags],
          }))
        : [],
  };
}

export function splitList(value: string): string[] {
  return [
    ...new Set(
      value
        .split(/[\n,]/)
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  ];
}

export function parseHourlyRate(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const rate = Number(trimmed);
  return Number.isFinite(rate) && rate >= 0 ? rate : Number.NaN;
}

export function validatePortfolioDraft(draft: PortfolioDraft): string | null {
  if (!draft.title.trim()) return 'Add a title for this portfolio entry.';
  return isHttpPortfolioUrl(draft.url.trim() || null)
    ? null
    : 'Use an http:// or https:// portfolio URL.';
}

export function adjustEditingIndex(current: number | null, removed: number): number | null {
  if (current === null || current === removed) return null;
  return current > removed ? current - 1 : current;
}

function toPortfolioEntry(draft: PortfolioDraft): PortfolioEntry {
  return {
    title: draft.title.trim(),
    skills: splitList(draft.skills),
    tags: splitList(draft.tags),
    url: draft.url.trim() || null,
  };
}

function draftFromEntry(entry: PortfolioEntry): PortfolioDraft {
  return {
    title: entry.title,
    skills: entry.skills.join(', '),
    tags: entry.tags.join(', '),
    url: entry.url ?? '',
  };
}

function focusInputElement(input: HTMLInputElement | null): void {
  if (!input) return;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  input.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'center',
  });
  input.focus({ preventScroll: true });
}

function SettingsApp() {
  const { mode, cycleTheme } = useTheme();
  const [skills, setSkills] = useState('');
  const [fallbackRate, setFallbackRate] = useState('');
  const [fallbackRateError, setFallbackRateError] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile>({
    hourlyRate: null,
    skills: [],
    preferences: {},
  });
  const [portfolio, setPortfolio] = useState<PortfolioEntry[]>([]);
  const [watchlist, setWatchlist] = useState<WatchlistRecord[]>([]);
  const [portfolioDraft, setPortfolioDraft] = useState<PortfolioDraft>(EMPTY_DRAFT);
  const [portfolioTitleError, setPortfolioTitleError] = useState<string | null>(null);
  const [portfolioUrlError, setPortfolioUrlError] = useState<string | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [profileStatus, setProfileStatus] = useState<Status>(null);
  const [profileSaving, setProfileSaving] = useState(false);
  const [portfolioStatus, setPortfolioStatus] = useState<Status>(null);
  const [portfolioSaving, setPortfolioSaving] = useState(false);
  const [watchlistStatus, setWatchlistStatus] = useState<Status>(null);
  const [watchlistRemoving, setWatchlistRemoving] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [clearStatus, setClearStatus] = useState<Status>(null);
  const [clearPending, setClearPending] = useState(false);
  const portfolioTitleRef = useRef<HTMLInputElement>(null);
  const loadRequestRef = useRef(0);

  const loadSettings = useCallback(async () => {
    const requestId = loadRequestRef.current + 1;
    loadRequestRef.current = requestId;
    setLoading(true);
    setLoadFailed(false);
    try {
      const { profile: storedProfile, portfolio: storedPortfolio } = await readSettingsData();
      const storedWatchlist = await listWatchlistedJobs();
      if (loadRequestRef.current !== requestId) return;
      if (storedProfile) {
        setProfile(storedProfile);
        setSkills(storedProfile.skills.join(', '));
        setFallbackRate(storedProfile.hourlyRate === null ? '' : String(storedProfile.hourlyRate));
      } else {
        setProfile({ hourlyRate: null, skills: [], preferences: {} });
        setSkills('');
        setFallbackRate('');
      }
      setPortfolio(storedPortfolio);
      setWatchlist(storedWatchlist);
      setProfileStatus(null);
    } catch {
      if (loadRequestRef.current === requestId) {
        setLoadFailed(true);
      }
    } finally {
      if (loadRequestRef.current === requestId) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSettings();
    return () => {
      loadRequestRef.current += 1;
    };
  }, [loadSettings]);

  function handleFallbackRateChange(nextRate: string) {
    setFallbackRate(nextRate);
    if (fallbackRateError) setFallbackRateError(null);
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (profileSaving) return;
    setProfileSaving(true);
    setProfileStatus(null);
    try {
      const hourlyRate = parseHourlyRate(fallbackRate);
      if (Number.isNaN(hourlyRate)) {
        setFallbackRateError('Enter a non-negative hourly rate, or leave it blank.');
        return;
      }
      setFallbackRateError(null);
      const nextProfile = { ...profile, hourlyRate, skills: splitList(skills) };
      const saved = await setUserProfile(nextProfile);
      setProfileStatus(
        saved
          ? { tone: 'success', message: 'Profile saved locally.' }
          : { tone: 'error', message: 'Local storage could not save your profile. Try again.' },
      );
      if (saved) setProfile(nextProfile);
    } finally {
      setProfileSaving(false);
    }
  }

  function clearPortfolioDraft(shouldFocus = false) {
    setEditingIndex(null);
    setPortfolioDraft({ ...EMPTY_DRAFT });
    setPortfolioTitleError(null);
    setPortfolioUrlError(null);
    setPortfolioStatus(null);
    if (shouldFocus) {
      focusInputElement(portfolioTitleRef.current);
    }
  }

  function startNewPortfolioEntry() {
    clearPortfolioDraft(true);
  }

  function cancelPortfolioEdit() {
    clearPortfolioDraft(false);
  }

  function handleChangePortfolioDraft(nextDraft: PortfolioDraft) {
    setPortfolioDraft(nextDraft);
    if (portfolioTitleError && nextDraft.title.trim()) setPortfolioTitleError(null);
    if (portfolioUrlError && isHttpPortfolioUrl(nextDraft.url.trim() || null)) {
      setPortfolioUrlError(null);
    }
  }

  function editPortfolioEntry(index: number) {
    const entry = portfolio[index];
    if (!entry) return;
    setEditingIndex(index);
    setPortfolioDraft(draftFromEntry(entry));
    setPortfolioTitleError(null);
    setPortfolioUrlError(null);
    setPortfolioStatus(null);
    focusInputElement(portfolioTitleRef.current);
  }

  async function savePortfolioEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (portfolioSaving) return;
    setPortfolioSaving(true);
    setPortfolioStatus(null);
    try {
      const titleError = !portfolioDraft.title.trim()
        ? 'Add a title for this portfolio entry.'
        : null;
      const urlError = isHttpPortfolioUrl(portfolioDraft.url.trim() || null)
        ? null
        : 'Use an http:// or https:// portfolio URL.';
      setPortfolioTitleError(titleError);
      setPortfolioUrlError(urlError);
      if (titleError || urlError) return;

      const entry = toPortfolioEntry(portfolioDraft);
      const saved =
        editingIndex === null
          ? await createPortfolio(entry)
          : await updatePortfolio(editingIndex, entry);
      if (!saved) {
        setPortfolioStatus({
          tone: 'error',
          message: 'Local storage could not save this portfolio entry. Try again.',
        });
        return;
      }
      setPortfolio((current) =>
        editingIndex === null
          ? [...current, entry]
          : current.map((item, index) => (index === editingIndex ? entry : item)),
      );
      clearPortfolioDraft(false);
      setPortfolioStatus({ tone: 'success', message: 'Portfolio saved locally.' });
    } finally {
      setPortfolioSaving(false);
    }
  }

  async function deletePortfolioEntry(index: number) {
    if (portfolioSaving) return;
    setPortfolioSaving(true);
    try {
      if (!(await removePortfolio(index))) {
        setPortfolioStatus({
          tone: 'error',
          message: 'Local storage could not remove this portfolio entry. Try again.',
        });
        return;
      }
      setPortfolio((current) => current.filter((_, position) => position !== index));
      if (editingIndex === index) {
        clearPortfolioDraft(false);
      } else {
        const adjustedIndex = adjustEditingIndex(editingIndex, index);
        if (adjustedIndex !== editingIndex) setEditingIndex(adjustedIndex);
      }
      setPortfolioStatus({ tone: 'success', message: 'Portfolio entry removed locally.' });
    } finally {
      setPortfolioSaving(false);
    }
  }

  async function removeWatchlistJob(jobId: string) {
    if (watchlistRemoving) return;
    setWatchlistRemoving(true);
    setWatchlistStatus(null);
    try {
      if (!(await removeWatchlistedJob(jobId))) {
        setWatchlistStatus({
          tone: 'error',
          message: 'Local storage could not remove this saved job. Try again.',
        });
        return;
      }
      setWatchlist((current) => current.filter((entry) => entry.jobId !== jobId));
      setWatchlistStatus({ tone: 'success', message: 'Saved job removed locally.' });
    } catch {
      setWatchlistStatus({
        tone: 'error',
        message: 'Local storage could not remove this saved job. Try again.',
      });
    } finally {
      setWatchlistRemoving(false);
    }
  }

  async function clearLocalData(skipConfirm = false) {
    if (clearPending || loading || loadFailed) return;
    if (
      !skipConfirm &&
      typeof window !== 'undefined' &&
      typeof window.confirm === 'function' &&
      !window.confirm(
        'Clear local history, jobs, applications, and watchlist? Your profile, portfolio, and settings will be preserved.',
      )
    ) {
      return;
    }
    setClearPending(true);
    setClearStatus(null);
    try {
      const cleared = await clearAllLocalData();
      if (cleared) setWatchlist([]);
      setClearStatus(
        cleared
          ? { tone: 'success', message: 'Local history and job data cleared.' }
          : { tone: 'error', message: 'Local data could not be cleared. Try again.' },
      );
    } catch {
      setClearStatus({ tone: 'error', message: 'Local data could not be cleared. Try again.' });
    } finally {
      setClearPending(false);
    }
  }

  const clearDataDisabled = loading || loadFailed || clearPending;
  const profileDisabled = loading || loadFailed || profileSaving;
  const portfolioDisabled = loading || loadFailed || portfolioSaving;
  const watchlistDisabled = loading || loadFailed || watchlistRemoving;

  return (
    <SettingsContent
      loading={loading}
      loadFailed={loadFailed}
      onRetryLoad={loadSettings}
      skills={skills}
      setSkills={setSkills}
      fallbackRate={fallbackRate}
      setFallbackRate={handleFallbackRateChange}
      fallbackRateError={fallbackRateError}
      profileDisabled={profileDisabled}
      saveProfile={saveProfile}
      profileStatus={profileStatus}
      portfolio={portfolio}
      portfolioDisabled={portfolioDisabled}
      startNewPortfolioEntry={startNewPortfolioEntry}
      cancelPortfolioEdit={cancelPortfolioEdit}
      editPortfolioEntry={editPortfolioEntry}
      deletePortfolioEntry={deletePortfolioEntry}
      portfolioDraft={portfolioDraft}
      setPortfolioDraft={handleChangePortfolioDraft}
      portfolioTitleError={portfolioTitleError}
      portfolioUrlError={portfolioUrlError}
      portfolioTitleRef={portfolioTitleRef}
      editingIndex={editingIndex}
      savePortfolioEntry={savePortfolioEntry}
      portfolioStatus={portfolioStatus}
      watchlist={watchlist}
      watchlistDisabled={watchlistDisabled}
      removeWatchlistJob={removeWatchlistJob}
      watchlistStatus={watchlistStatus}
      clearDataDisabled={clearDataDisabled}
      clearLocalData={clearLocalData}
      clearPending={clearPending}
      clearStatus={clearStatus}
      themeMode={mode}
      onToggleTheme={cycleTheme}
    />
  );
}

export { SettingsApp };
export default SettingsApp;
