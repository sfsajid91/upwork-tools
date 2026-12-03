import { describe, expect, test } from 'bun:test';
import { renderToString } from 'react-dom/server';
import SettingsApp, {
  adjustEditingIndex,
  isHttpPortfolioUrl,
  isSettingsPortfolioEntry,
  isSettingsProfile,
  parseHourlyRate,
  splitList,
  validatePortfolioDraft,
} from '../../../src/entrypoints/options/App';
import { SettingsContent } from '../../../src/entrypoints/options/SettingsContent';

const NOOP = () => {};

function renderSettings(overrides: Partial<Parameters<typeof SettingsContent>[0]> = {}): string {
  return renderToString(
    <SettingsContent
      loading={false}
      loadFailed={false}
      onRetryLoad={NOOP}
      skills=""
      setSkills={NOOP}
      fallbackRate=""
      setFallbackRate={NOOP}
      fallbackRateError={null}
      profileDisabled={false}
      saveProfile={NOOP}
      profileStatus={null}
      portfolio={[]}
      portfolioDisabled={false}
      startNewPortfolioEntry={NOOP}
      cancelPortfolioEdit={NOOP}
      editPortfolioEntry={NOOP}
      deletePortfolioEntry={NOOP}
      portfolioDraft={{ title: '', skills: '', tags: '', url: '' }}
      setPortfolioDraft={NOOP}
      portfolioTitleError={null}
      portfolioUrlError={null}
      editingIndex={null}
      savePortfolioEntry={NOOP}
      portfolioStatus={null}
      watchlist={[]}
      watchlistDisabled={false}
      removeWatchlistJob={NOOP}
      watchlistStatus={null}
      clearDataDisabled={false}
      clearLocalData={NOOP}
      clearPending={false}
      clearStatus={null}
      themeMode="system"
      onToggleTheme={NOOP}
      {...overrides}
    />,
  );
}

describe('settings surface', () => {
  test('renders accessible settings sections and profile forms', () => {
    const html = renderToString(<SettingsApp />);
    const addEntryButton = html.match(/<button[^>]*>\s*Add entry\s*<\/button>/)?.[0] ?? '';
    expect(addEntryButton.includes('disabled')).toBe(true);
    const profileSaveButton = html.match(/<button[^>]*>\s*Save profile\s*<\/button>/)?.[0] ?? '';
    expect(profileSaveButton.includes('disabled')).toBe(true);
    const portfolioTitleInput = html.match(/<input[^>]*id="portfolio-title"[^>]*>/)?.[0] ?? '';
    expect(portfolioTitleInput.includes('disabled')).toBe(true);
    expect(html.includes('Settings')).toBe(true);
    expect(html.includes('aria-label="Settings sections"')).toBe(true);
    expect(html.includes('href="#profile"')).toBe(true);
    expect(html.includes('href="#portfolio"')).toBe(true);
    expect(html.includes('href="#watchlist"')).toBe(true);
    expect(html.includes('href="#data"')).toBe(true);
    expect(html.includes('for="profile-skills"')).toBe(true);
    expect(html.includes('Fallback hourly rate')).toBe(true);
    expect(html.includes('Portfolio')).toBe(true);
    expect(html.includes('Watchlist')).toBe(true);
    expect(html.includes('No saved jobs yet.')).toBe(true);
    expect(html.includes('for="portfolio-url"')).toBe(true);
  });

  test('renders storage-read recovery instead of empty states when load fails', () => {
    const html = renderSettings({ loadFailed: true });
    expect(html.includes('Could not read local settings')).toBe(true);
    expect(html.includes('Try again')).toBe(true);
    expect(html.includes('No portfolio entries yet')).toBe(false);
    expect(html.includes('No saved jobs yet.')).toBe(false);
  });

  test('renders item-specific accessible labels and inline validation errors', () => {
    const html = renderSettings({
      skills: 'TypeScript, React',
      fallbackRate: '-5',
      fallbackRateError: 'Enter a non-negative hourly rate, or leave it blank.',
      portfolioTitleError: 'Add a title for this portfolio entry.',
      portfolioUrlError: 'Use an http:// or https:// portfolio URL.',
      portfolio: [
        {
          title: 'B2B Billing Ledger',
          skills: ['TypeScript'],
          tags: ['SaaS'],
          url: 'https://example.com/ledger',
        },
      ],
      watchlist: [
        {
          jobId: '~021987654321',
          job: {
            id: '~021987654321',
            title: 'TypeScript Extension Engineer',
            description: null,
            status: 'OPEN',
            type: 'hourly',
            postedOn: null,
            publishTime: null,
            workload: null,
            contractorTier: null,
            budgetAmount: 90,
            budgetCurrency: 'USD',
            hourlyBudgetMin: 80,
            hourlyBudgetMax: 100,
            duration: null,
            category: null,
            skills: ['TypeScript'],
            restrictions: [],
          },
          latestSnapshotId: null,
          savedAt: Date.now() - 3_600_000,
        },
      ],
    });
    expect(html.includes('aria-label="Edit B2B Billing Ledger"')).toBe(true);
    expect(html.includes('aria-label="Remove B2B Billing Ledger"')).toBe(true);
    expect(
      html.includes('aria-label="Copy job ID ~021987654321 for TypeScript Extension Engineer"'),
    ).toBe(true);
    expect(html.includes('aria-label="Open TypeScript Extension Engineer on Upwork"')).toBe(true);
    expect(html.includes('aria-label="Remove TypeScript Extension Engineer from watchlist"')).toBe(
      true,
    );
    expect(html.includes('id="rate-error"')).toBe(true);
    expect(html.includes('id="portfolio-title-error"')).toBe(true);
    expect(html.includes('id="portfolio-url-error"')).toBe(true);
    expect(html.includes('animate-ping')).toBe(false);
  });

  test('normalizes list fields and rejects invalid fallback values and URLs', () => {
    expect(splitList('React, TypeScript\nReact')).toEqual(['React', 'TypeScript']);
    expect(parseHourlyRate('')).toBeNull();
    expect(parseHourlyRate('0')).toBe(0);
    expect(Number.isNaN(parseHourlyRate('-1'))).toBe(true);
    expect(
      validatePortfolioDraft({ title: '', skills: '', tags: '', url: '' })?.includes('title'),
    ).toBe(true);
    expect(
      validatePortfolioDraft({
        title: 'Project',
        skills: '',
        tags: '',
        url: 'javascript:alert(1)',
      })?.includes('http'),
    ).toBe(true);
    expect(
      validatePortfolioDraft({
        title: 'Project',
        skills: '',
        tags: '',
        url: 'https://example.test/project',
      }),
    ).toBeNull();
    expect(adjustEditingIndex(null, 0)).toBeNull();
    expect(adjustEditingIndex(2, 1)).toBe(1);
    expect(adjustEditingIndex(1, 2)).toBe(1);
    expect(adjustEditingIndex(2, 2)).toBeNull();
    expect(isSettingsProfile({ hourlyRate: null, skills: [], preferences: {} })).toBe(true);
    expect(isSettingsProfile({ hourlyRate: 0, skills: [], preferences: {} })).toBe(true);
    expect(isSettingsProfile({ hourlyRate: -1, skills: [], preferences: {} })).toBe(false);
    expect(isHttpPortfolioUrl(null)).toBe(true);
    expect(isHttpPortfolioUrl('javascript:alert(1)')).toBe(false);
    expect(
      isSettingsPortfolioEntry({
        title: 'Project',
        skills: [],
        tags: [],
        url: 'ftp://example.test',
      }),
    ).toBe(false);
    expect(isSettingsPortfolioEntry({ title: ' ', skills: [], tags: [], url: null })).toBe(false);
    expect(isSettingsPortfolioEntry({ title: 'Project', skills: [''], tags: [], url: null })).toBe(
      false,
    );
    expect(
      isSettingsPortfolioEntry({
        title: 'Project',
        skills: [],
        tags: [],
        url: 'https://example.test',
      }),
    ).toBe(true);
  });
});
