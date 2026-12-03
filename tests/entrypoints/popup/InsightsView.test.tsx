import { describe, expect, test } from 'bun:test';
import { renderToString } from 'react-dom/server';
import { resolveNextChartIndex } from '../../../src/entrypoints/popup/ApplicantHistoryChart';
import {
  ApplicantHistoryChart,
  AvailableState,
  EmptyState,
  LoadingState,
  MetricCell,
  ThemeToggle,
} from '../../../src/entrypoints/popup/InsightsView';
import { TopNav, type TopNavWatchlistAction } from '../../../src/entrypoints/popup/TopNav';
import { normalizeJobInsights } from '../../../src/lib/insights';
import { historyFixture, samplePayload, visitorFixture } from './InsightsView.test-support';

describe('InsightsView components', () => {
  test('renders EmptyState in default and error tones', () => {
    const defaultHtml = renderToString(
      <EmptyState title="No job insight yet" copy="Open an Upwork job" onRetry={() => {}} />,
    );
    expect(defaultHtml.includes('No job insight yet')).toBe(true);
    expect(defaultHtml.includes('Check this tab again')).toBe(true);
    expect(defaultHtml.includes('flex-1')).toBe(true);

    const errorHtml = renderToString(
      <EmptyState title="Insights unavailable" copy="Failed to read tab" tone="error" />,
    );
    expect(errorHtml.includes('Insights unavailable')).toBe(true);
    expect(errorHtml.includes('Failed to read tab')).toBe(true);
  });

  test('renders LoadingState with high-contrast skeleton markup anchored to viewport', () => {
    const html = renderToString(<LoadingState />);
    expect(html.includes('aria-busy="true"')).toBe(true);
    expect(html.includes('Loading job insights')).toBe(true);
    expect(html.includes('flex-1')).toBe(true);
    expect(html.includes('bg-foreground/15')).toBe(true);
  });

  test('renders interactive SVG chart with role="group", roving tabIndex, and baseline clearance', () => {
    const one = renderToString(
      <ApplicantHistoryChart captures={[{ capturedAt: 1_000, applicants: 4 }]} />,
    );
    expect(one.includes('<svg')).toBe(true);
    expect(one.includes('role="group"')).toBe(true);
    expect(one.includes('role="img"')).toBe(false);
    expect(one.includes('<circle')).toBe(true);
    expect(one.includes('<path')).toBe(false);
    expect(one.includes('First capture recorded')).toBe(true);
    expect(one.includes('Capture: 4 proposals ·')).toBe(true);
    expect(one.includes('role="button"')).toBe(true);
    expect(one.includes('tabindex="0"')).toBe(true);
    expect(one.includes('focus-visible:outline-2')).toBe(true);
    expect(one.includes('outline-none')).toBe(false);

    const two = renderToString(
      <ApplicantHistoryChart
        captures={[
          { capturedAt: 1_000, applicants: 4 },
          { capturedAt: 7_200_000, applicants: 6 },
        ]}
      />,
    );
    expect(two.includes('<path')).toBe(true);
    expect(two.includes('linearGradient')).toBe(true);
    expect(two.includes('stop-color="currentColor"')).toBe(true);
    expect(two.includes('#10b981')).toBe(false);
    expect(two.includes('stroke-primary/35')).toBe(true);
    expect(two.includes('Capture: 6 proposals ·')).toBe(true);
    expect(two.includes('(+2)')).toBe(true);
    expect(two.includes('y1="90"')).toBe(true);
    expect(two.includes('cy="90"')).toBe(false);

    const threeDefault = renderToString(
      <ApplicantHistoryChart
        captures={[
          { capturedAt: 1_000, applicants: 4 },
          { capturedAt: 3_600_000, applicants: 5 },
          { capturedAt: 7_200_000, applicants: 8 },
        ]}
      />,
    );
    expect(threeDefault.includes('text-primary')).toBe(true);
    expect(threeDefault.includes('Capture: 8 proposals ·')).toBe(true);
    expect(threeDefault.includes('(+3)')).toBe(true);
    expect(threeDefault.includes('aria-pressed="true"')).toBe(true);
    expect(threeDefault.match(/tabindex="0"/g)?.length).toBe(1);
    expect(threeDefault.match(/tabindex="-1"/g)?.length).toBe(2);

    const threeMiddleSelected = renderToString(
      <ApplicantHistoryChart
        captures={[
          { capturedAt: 1_000, applicants: 4 },
          { capturedAt: 3_600_000, applicants: 5 },
          { capturedAt: 7_200_000, applicants: 8 },
        ]}
        initialSelectedIndex={1}
      />,
    );
    expect(threeMiddleSelected.includes('Capture: 5 proposals ·')).toBe(true);
    expect(threeMiddleSelected.includes('(+1)')).toBe(true);

    expect(resolveNextChartIndex(2, 3, 'ArrowLeft')).toBe(1);
    expect(resolveNextChartIndex(0, 3, 'ArrowLeft')).toBe(0);
    expect(resolveNextChartIndex(1, 3, 'ArrowRight')).toBe(2);
    expect(resolveNextChartIndex(2, 3, 'ArrowRight')).toBe(2);
    expect(resolveNextChartIndex(1, 3, 'Home')).toBe(0);
    expect(resolveNextChartIndex(0, 3, 'End')).toBe(2);
    expect(resolveNextChartIndex(1, 3, 'Enter')).toBe(1);
    expect(resolveNextChartIndex(1, 3, ' ')).toBe(1);
    expect(resolveNextChartIndex(1, 3, 'Escape')).toBeNull();
  });

  test('renders friendly history labels, tracking span, and history fallback notice', () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const html = renderToString(
      <AvailableState insights={insights} history={historyFixture} historyFallback={true} />,
    );
    expect(html.includes('2 captures · 3.2 hrs')).toBe(true);
    expect(html.includes('Total growth')).toBe(true);
    expect(html.includes('Since last check')).toBe(true);
    expect(html.includes('Proposals/hour')).toBe(true);
    expect(html.includes('↑ +2')).toBe(true);
    expect(html.includes('Since first')).toBe(false);
    expect(html.includes('Since prior')).toBe(false);
    expect(html.includes('Showing session-only insights.')).toBe(true);
  });

  test('renders hourly budget range in header and footer instead of Not provided', () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const hourlyHtml = renderToString(
      <AvailableState
        insights={{
          ...insights,
          job: {
            ...insights.job,
            type: 'HOURLY',
            budgetAmount: null,
            budgetCurrency: 'USD',
            hourlyBudgetMin: 65,
            hourlyBudgetMax: 95,
          },
        }}
      />,
    );
    expect(hourlyHtml.includes('$65–$95/hr')).toBe(true);
    expect(hourlyHtml.includes('Budget: $65–$95/hr')).toBe(true);
    expect(hourlyHtml.includes('Budget: Not provided')).toBe(false);
    expect(hourlyHtml.match(/\$65–\$95\/hr/g)?.length).toBe(2);
  });

  test('maps FILLED status to destructive badge and OPEN status to success badge', () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const filledHtml = renderToString(<AvailableState insights={insights} />);
    expect(filledHtml.includes('bg-destructive-surface text-destructive')).toBe(true);
    expect(filledHtml.includes('>Filled<')).toBe(true);

    const openHtml = renderToString(
      <AvailableState insights={{ ...insights, job: { ...insights.job, status: 'OPEN' } }} />,
    );
    expect(openHtml.includes('bg-success-surface text-success-ink')).toBe(true);
    expect(openHtml.includes('>Open<')).toBe(true);
  });

  test('renders AvailableState with exact proposals, client quality, fit, and single star in history', () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const html = renderToString(<AvailableState insights={insights} />);
    expect(html.includes('Exact Proposals')).toBe(true);
    expect(html.includes('38')).toBe(true);
    expect(html.includes('10.5%')).toBe(true);
    expect(html.includes('Interview invites')).toBe(true);
    expect(html.includes('Invites ÷ proposals')).toBe(true);
    expect(html.includes('Client Track Record')).toBe(true);
    expect(html.includes('Verified')).toBe(true);
    expect(html.includes('4.99')).toBe(true);
    expect(html.includes('Your Fit &amp; Rates')).toBe(true);
    expect(html.includes('Related Previous Jobs')).toBe(true);
    expect(html.includes('Repeat Context')).toBe(true);
    expect(html.includes('5.00')).toBe(true);
    expect(html.includes('★')).toBe(false);
    expect(html.includes('Qualifications Matched')).toBe(true);
    expect(html.includes('1/2')).toBe(true);
    expect(html.includes('<details')).toBe(true);
    expect(html.includes('Qualification details')).toBe(true);
    expect(html.includes('EnglishLevel')).toBe(true);
    expect(html.includes('Client:')).toBe(true);
    expect(html.includes('Freelancer:')).toBe(true);
    expect(html.includes('Matched')).toBe(true);
    expect(html.includes('Not matched')).toBe(true);
  });

  test('distinguishes an explicit filled status from a hiring-count notice on an open job', () => {
    const insights = normalizeJobInsights(samplePayload());
    if (!insights) throw new Error('Expected normalized job details');

    const filled = renderToString(<AvailableState insights={insights} />);
    expect(filled).toContain('Position already filled');

    const open = renderToString(
      <AvailableState insights={{ ...insights, job: { ...insights.job, status: 'OPEN' } }} />,
    );
    expect(open).toContain('1 hire for 1 listed position');
    expect(open).not.toContain('Position already filled');
  });

  test('renders similar opportunities for authenticated insights', () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const html = renderToString(
      <AvailableState
        insights={{
          ...insights,
          similarJobs: [
            {
              id: null,
              ciphertext: 'similar-auth',
              title: 'Authenticated similar opportunity',
              description: null,
              amount: 100,
              currency: 'USD',
              contractorTier: null,
              type: 'FIXED',
              durationLabel: null,
              skills: ['TypeScript'],
            },
          ],
        }}
      />,
    );

    expect(html.includes('Similar Opportunities')).toBe(true);
    expect(html.includes('Authenticated similar opportunity')).toBe(true);
  });

  test('renders visitor view without personal fit or application outcomes', () => {
    const insights = normalizeJobInsights(visitorFixture);
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('visitor insights should not be null');

    const html = renderToString(<AvailableState insights={insights} />);
    expect(html.includes('Public Job View')).toBe(true);
    expect(html.includes('Exact Proposals')).toBe(true);
    expect(html.includes('Interview invites')).toBe(true);
    expect(html.includes('Client Track Record')).toBe(true);
    expect(html.includes('Qualifications')).toBe(true);
    expect(html.includes('India')).toBe(true);
    expect(html.includes('Similar Opportunities')).toBe(true);
    expect(html.includes('WordPress')).toBe(true);
    expect(html.includes('Personal Fit')).toBe(true);
    expect(
      html.includes(
        'Log in to Upwork to view personal skill match %, portfolio ranking, and rate comparison.',
      ),
    ).toBe(true);
    expect(html.includes('Application Outcomes')).toBe(false);
    expect(html.includes('Client Hiring History')).toBe(false);
    expect(html.includes('Public GraphQL snapshot')).toBe(true);
  });

  test('renders local personalization and fallback rate context', () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const html = renderToString(
      <AvailableState
        insights={{
          ...insights,
          fit: { ...insights.fit, freelancerHourlyRate: null, rateContext: null },
        }}
        personalization={{
          fallbackHourlyRate: 42,
          skillMatch: { matched: 1, total: 2, matchedSkills: ['React'] },
          portfolioMatches: [
            {
              title: 'Cloudflare project',
              skills: ['TypeScript'],
              tags: [],
              url: 'https://example.test/project',
              titleOverlap: ['cloudflare'],
              skillOverlap: ['typescript'],
              tagOverlap: [],
            },
          ],
        }}
      />,
    );

    expect(html.includes('Profile skill match')).toBe(true);
    expect(html.includes('Matched:') && html.includes('React')).toBe(true);
    expect(html.includes('Local fallback')).toBe(true);
    expect(html.includes('Rate Comparison')).toBe(true);
    expect(html.includes('~4.1× client average')).toBe(true);
    expect(html.includes('Matching portfolio work')).toBe(true);
    expect(html.includes('Title: cloudflare')).toBe(true);
    expect(html.includes('href="https://example.test/project"')).toBe(true);
    expect(html.includes('target="_blank"')).toBe(true);
    expect(html.includes('rel="noopener noreferrer"')).toBe(true);

    const unifiedSummaries = html.match(
      /<summary class="flex cursor-pointer items-center justify-between gap-2 bg-muted px-3\.5 py-2\.5 text-xs font-semibold text-foreground select-none hover:bg-secondary group-open:border-b group-open:border-border">/g,
    );
    expect(unifiedSummaries?.length).toBe(4);
  });

  test('renders application conversion outcomes with denominators and unavailable interview metrics', () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const withInterviews = renderToString(
      <AvailableState
        insights={insights}
        history={{
          ...historyFixture,
          captures: [],
          summary: null,
          velocity: null,
          conversion: {
            applications: 4,
            interviews: 2,
            hires: 1,
            applyToInterviewRate: 50,
            applyToInterviewDenominator: 4,
            interviewToHireRate: 50,
            interviewToHireDenominator: 2,
          },
        }}
      />,
    );

    expect(withInterviews.includes('Application Outcomes')).toBe(true);
    expect(withInterviews.includes('Apply → Interview')).toBe(true);
    expect(withInterviews.includes('n=4')).toBe(true);
    expect(withInterviews.includes('Interview → Hire')).toBe(true);
    expect(withInterviews.includes('n=2')).toBe(true);

    const withoutInterviews = renderToString(
      <AvailableState
        insights={insights}
        history={{
          ...historyFixture,
          captures: [],
          summary: null,
          velocity: null,
          conversion: {
            applications: 1,
            interviews: 0,
            hires: 0,
            applyToInterviewRate: null,
            applyToInterviewDenominator: 1,
            interviewToHireRate: null,
            interviewToHireDenominator: 0,
          },
        }}
      />,
    );
    expect(withoutInterviews.includes('Not available')).toBe(true);
    expect(withoutInterviews.includes('Not tracked')).toBe(true);
    expect(
      withoutInterviews.includes(
        '<span class="font-normal text-muted-foreground">Not available</span>',
      ),
    ).toBe(true);
    expect(
      renderToString(<MetricCell label="Rate" value="Not available" />).includes(
        'font-normal text-muted-foreground',
      ),
    ).toBe(true);
  });

  test('renders unavailable qualification summary when matches are absent', () => {
    const payload = samplePayload();
    const insights = normalizeJobInsights({
      data: {
        jobAuthDetails: {
          ...payload.data.jobAuthDetails,
          currentUserInfo: {},
        },
      },
    });
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const html = renderToString(<AvailableState insights={insights} />);
    expect(html.includes('Qualifications Matched')).toBe(true);
    expect(html.includes('Not available')).toBe(true);
    expect(html.includes('Qualification details')).toBe(false);
  });

  test('renders TopNav watchlist controls for save, saving, saved, removing, missing ID, and storage error', () => {
    const insights = normalizeJobInsights(samplePayload());
    expect(insights).not.toBeNull();
    if (!insights) throw new Error('insights should not be null');

    const renderNav = (watchlistAction: TopNavWatchlistAction) =>
      renderToString(<TopNav watchlistAction={watchlistAction} />);
    const onToggle = () => {};

    const notSavedHtml = renderNav({
      jobId: insights.job.id,
      status: { kind: 'not-saved' },
      onToggle,
    });
    expect(notSavedHtml.includes('bg-primary text-primary-foreground')).toBe(true);
    expect(notSavedHtml.includes('>Save<')).toBe(true);
    expect(notSavedHtml.includes('Save job to watchlist')).toBe(true);
    expect(notSavedHtml.includes('role="status"')).toBe(true);
    expect(notSavedHtml.includes('Not saved')).toBe(true);

    const savingHtml = renderNav({
      jobId: insights.job.id,
      status: { kind: 'not-saved' },
      busy: true,
      onToggle,
    });
    expect(savingHtml.includes('aria-disabled="true"')).toBe(true);
    expect(savingHtml.includes(' disabled=""')).toBe(false);
    expect(savingHtml.includes('>Saving…<')).toBe(true);

    const savedHtml = renderNav({ jobId: insights.job.id, status: { kind: 'saved' }, onToggle });
    expect(savedHtml.includes('border-border bg-background')).toBe(true);
    expect(savedHtml.includes('fill-primary')).toBe(true);
    expect(savedHtml.includes('>Saved<')).toBe(true);
    expect(savedHtml.includes('Saved locally')).toBe(true);
    expect(savedHtml.includes('Remove job from watchlist')).toBe(true);

    const removingHtml = renderNav({
      jobId: insights.job.id,
      status: { kind: 'saved' },
      busy: true,
      onToggle,
    });
    expect(removingHtml.includes('aria-disabled="true"')).toBe(true);
    expect(removingHtml.includes(' disabled=""')).toBe(false);
    expect(removingHtml.includes('>Removing…<')).toBe(true);
    expect(removingHtml.includes('>Saving…<')).toBe(false);

    const missingIdHtml = renderNav({ jobId: null, status: { kind: 'not-saved' }, onToggle });
    expect(missingIdHtml.includes('disabled=""')).toBe(true);
    expect(missingIdHtml.includes('Unavailable without a job ID')).toBe(true);
    expect(missingIdHtml.includes('Watchlist unavailable')).toBe(true);

    const storageErrorHtml = renderNav({
      jobId: insights.job.id,
      status: { kind: 'unavailable', reason: 'storage' },
      onToggle,
    });
    expect(storageErrorHtml.includes('disabled=""')).toBe(true);
    expect(storageErrorHtml.includes('Local storage unavailable')).toBe(true);
    expect(storageErrorHtml.includes('Watchlist unavailable')).toBe(true);

    const availableHtml = renderToString(
      <AvailableState
        insights={insights}
        watchlistStatus={{ kind: 'unavailable', reason: 'storage' }}
      />,
    );
    expect(availableHtml.includes('Observed application')).toBe(true);
    expect(availableHtml.includes('Already applied')).toBe(true);
    expect(availableHtml.includes('Local storage unavailable')).toBe(true);
    expect(availableHtml.toLowerCase().includes('recommend')).toBe(false);
  });

  test('renders ThemeToggle in system, light, and dark modes', () => {
    expect(
      renderToString(<ThemeToggle mode="system" onToggle={() => {}} />).includes('System'),
    ).toBe(true);
    expect(renderToString(<ThemeToggle mode="light" onToggle={() => {}} />).includes('Light')).toBe(
      true,
    );
    expect(renderToString(<ThemeToggle mode="dark" onToggle={() => {}} />).includes('Dark')).toBe(
      true,
    );
  });
});
