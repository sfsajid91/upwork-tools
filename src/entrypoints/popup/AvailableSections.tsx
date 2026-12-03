import { Badge } from '@/components/ui/badge';
import {
  formatApplicationState,
  formatDate,
  formatJobBudget,
  formatMoney,
  formatRateContext,
} from '../../lib/format';
import type { ClientHistoryEntry, JobInsights } from '../../lib/insights';
import {
  HistoryDetails,
  LedgerRow,
  type PopupPersonalization,
  PortfolioMatches,
  QualificationDetails,
  SimilarOpportunities,
} from './PopupComponents';
import { TargetIcon } from './PopupIcons';

export function FitSection({
  insights,
  personalization,
}: {
  insights: JobInsights;
  personalization: PopupPersonalization;
}) {
  const { client, fit } = insights;
  const effectiveFreelancerHourlyRate =
    fit.freelancerHourlyRate ?? personalization.fallbackHourlyRate;
  const effectiveRateContext =
    fit.rateContext ??
    (effectiveFreelancerHourlyRate !== null &&
    client.averageHourlyRate !== null &&
    client.averageHourlyRate > 0
      ? effectiveFreelancerHourlyRate / client.averageHourlyRate
      : null);
  const usesFallbackHourlyRate =
    fit.freelancerHourlyRate === null && personalization.fallbackHourlyRate !== null;
  const qualificationSummary =
    fit.qualificationsMatched !== null && fit.qualificationsTotal !== null
      ? `${fit.qualificationsMatched}/${fit.qualificationsTotal}`
      : null;

  return insights.viewerMode === 'visitor' ? (
    <section
      className="border-b border-warning-border bg-warning-surface px-4 py-3 text-warning-foreground"
      aria-labelledby="fit-heading"
    >
      <h2 id="fit-heading" className="text-xs font-semibold">
        Personal Fit
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed">
        Log in to Upwork to view personal skill match %, portfolio ranking, and rate comparison.
      </p>
    </section>
  ) : (
    <>
      <section
        className="border-b border-border bg-card text-card-foreground"
        aria-labelledby="fit-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted px-4 py-2">
          <div className="flex items-center gap-1.5">
            <TargetIcon className="size-3.5 text-muted-foreground" />
            <h2 id="fit-heading" className="text-xs font-semibold text-foreground">
              Your Fit & Rates
            </h2>
          </div>
          {fit.applicationState && (
            <Badge variant="neutral">{formatApplicationState(fit.applicationState)}</Badge>
          )}
        </div>

        <div className="divide-y divide-border px-4">
          <LedgerRow
            label="Qualifications Matched"
            value={<Badge variant="neutral">{qualificationSummary ?? 'Not available'}</Badge>}
          />

          {personalization.skillMatch && (
            <div className="py-2 text-xs">
              <div className="flex items-baseline justify-between gap-3">
                <span className="shrink-0 text-muted-foreground">Profile skill match</span>
                <span className="font-semibold tabular-nums text-foreground">
                  {`${personalization.skillMatch.matched}/${personalization.skillMatch.total}`}
                </span>
              </div>
              {personalization.skillMatch.matchedSkills.length > 0 && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Matched: {personalization.skillMatch.matchedSkills.join(' · ')}
                </p>
              )}
            </div>
          )}

          <LedgerRow
            label="Your Hourly Rate"
            value={formatMoney(effectiveFreelancerHourlyRate, 'USD')}
            subvalue={usesFallbackHourlyRate ? 'Local fallback' : undefined}
          />

          <LedgerRow label="Client Avg Rate" value={formatMoney(client.averageHourlyRate, 'USD')} />

          {effectiveRateContext !== null && (
            <LedgerRow
              label="Rate Comparison"
              value={<Badge variant="outline">{formatRateContext(effectiveRateContext)}</Badge>}
            />
          )}
        </div>
      </section>

      <QualificationDetails details={fit.qualificationDetails ?? []} />
      <PortfolioMatches matches={personalization.portfolioMatches} />
    </>
  );
}

export function AvailableTail({
  insights,
  clientHistory,
}: {
  insights: JobInsights;
  clientHistory: { recentJobs: ClientHistoryEntry[]; relatedJobs: ClientHistoryEntry[] };
}) {
  return (
    <>
      {insights.similarJobs.length > 0 && <SimilarOpportunities jobs={insights.similarJobs} />}
      {insights.viewerMode === 'authenticated' && (
        <>
          <HistoryDetails
            title="Related Previous Jobs"
            jobs={clientHistory.relatedJobs}
            badgeText="Repeat Context"
            defaultOpen={true}
          />
          <HistoryDetails title="Client Hiring History" jobs={clientHistory.recentJobs} />
        </>
      )}
      <footer className="flex flex-col gap-1 bg-muted px-4 py-3 text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
          <span className="tabular-nums">Posted: {formatDate(insights.job.postedOn)}</span>
          <span className="font-semibold tabular-nums text-foreground">
            {`Budget: ${formatJobBudget(insights.job)}`}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          {insights.viewerMode === 'visitor'
            ? 'Local session insights · Public GraphQL snapshot'
            : 'Local session insights · Authenticated GraphQL snapshot'}
        </p>
      </footer>
    </>
  );
}
