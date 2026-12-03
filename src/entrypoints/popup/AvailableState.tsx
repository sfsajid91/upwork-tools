import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { cn } from 'cn';
import {
  formatApplicationState,
  formatJobBudget,
  formatJobStatus,
  formatMoney,
  formatNumber,
  formatRelativeCaptureTime,
  formatTrackingSpan,
} from '../../lib/format';
import type { JobInsights } from '../../lib/insights';
import type { JobHistoryResponse } from '../../lib/protocol';
import { ApplicantHistoryChart } from './ApplicantHistoryChart';
import { AvailableTail, FitSection } from './AvailableSections';
import { ClientTrackRecordCard } from './ClientTrackRecordCard';
import { ExactProposalsCard } from './ExactProposalsCard';
import {
  ConversionSummary,
  LedgerRow,
  MetricCell,
  type PopupPersonalization,
  VisitorQualifications,
  WarningStrip,
  type WatchlistStatus,
} from './PopupComponents';
import { BuildingIcon } from './PopupIcons';
import { getWatchlistStatusText, resolveEffectiveWatchlistStatus } from './TopNav';

const EMPTY_POPUP_PERSONALIZATION: PopupPersonalization = {
  fallbackHourlyRate: null,
  skillMatch: null,
  portfolioMatches: [],
};

export function AvailableState({
  insights,
  history,
  personalization = EMPTY_POPUP_PERSONALIZATION,
  historyFallback = false,
  watchlistStatus,
}: {
  insights: JobInsights;
  history?: JobHistoryResponse | null;
  personalization?: PopupPersonalization;
  historyFallback?: boolean;
  watchlistStatus?: WatchlistStatus;
}) {
  const { job, activity, client, fit, history: clientHistory } = insights;
  const effectiveWatchlistStatus = watchlistStatus
    ? resolveEffectiveWatchlistStatus(job.id, watchlistStatus)
    : null;

  const observedApplicationLabel =
    fit.applicationState === null
      ? 'Observed application state: Not observed'
      : `Observed application state: ${formatApplicationState(fit.applicationState)}`;

  const normalizedStatus = job.status?.toUpperCase();
  const statusVariant =
    normalizedStatus === 'OPEN'
      ? 'success'
      : normalizedStatus === 'FILLED'
        ? 'destructive'
        : 'neutral';

  const formattedBudget = formatJobBudget(job);
  const isBudgetProvided = formattedBudget !== 'Not provided';
  const metadataParts = [job.type, job.contractorTier, job.category].filter(Boolean);
  const historyCaptures = history?.captures ?? [];
  const firstHistoryCapture = historyCaptures[0];
  const latestHistoryCapture = historyCaptures.at(-1);
  const historyTrackingLabel =
    history?.summary && historyCaptures.length === 1 && firstHistoryCapture
      ? `1 capture · First tracked ${formatRelativeCaptureTime(firstHistoryCapture.capturedAt)}`
      : history?.summary && firstHistoryCapture && latestHistoryCapture
        ? `${historyCaptures.length} captures · ${formatTrackingSpan(firstHistoryCapture.capturedAt, latestHistoryCapture.capturedAt)}`
        : `${history?.summary?.snapshotCount ?? 0} captures`;

  const historyMetricCount = [
    history?.summary?.firstSeenDelta,
    history?.summary?.recentDelta,
    history?.velocity,
  ].filter((value) => value !== null && value !== undefined).length;
  const historyMetricGridClass =
    historyMetricCount === 1
      ? 'grid-cols-1'
      : historyMetricCount === 2
        ? 'grid-cols-2'
        : 'grid-cols-3';

  return (
    <div className="flex flex-col">
      <header className="border-b border-border bg-background px-4 py-3 text-foreground">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant={statusVariant}>{formatJobStatus(job.status)}</Badge>
            {insights.viewerMode === 'visitor' && (
              <Badge variant="warning" role="status">
                Public Job View
              </Badge>
            )}
          </div>
          <span
            className={cn(
              'ml-auto text-right tabular-nums',
              isBudgetProvided
                ? 'text-sm font-bold tracking-tight text-foreground'
                : 'text-xs font-normal text-muted-foreground',
            )}
          >
            {formattedBudget}
          </span>
        </div>

        <h1 className="mt-2 text-base leading-snug font-bold tracking-tight text-foreground">
          {job.title ?? 'Untitled Job'}
        </h1>

        {metadataParts.length > 0 && (
          <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-muted-foreground">
            {metadataParts.map((part, index) => (
              <span key={part} className="inline-flex items-center gap-1.5">
                {index > 0 && <span aria-hidden="true">·</span>}
                <span>{part}</span>
              </span>
            ))}
          </p>
        )}

        {effectiveWatchlistStatus?.kind === 'unavailable' && (
          <p className="mt-1.5 text-xs text-muted-foreground">
            {getWatchlistStatusText(effectiveWatchlistStatus)}
          </p>
        )}

        {historyFallback && (
          <div className="mt-2.5">
            <Alert variant="warning" role="status" aria-live="polite">
              <AlertDescription>
                Showing session-only insights. Optional history storage was unavailable.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {insights.viewerMode === 'authenticated' && (
          <div
            className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 border-t border-border pt-2 text-xs"
            role="status"
            aria-label={observedApplicationLabel}
          >
            <span className="text-muted-foreground">Observed application</span>
            <span className="ml-auto text-right font-semibold text-foreground">
              {formatApplicationState(fit.applicationState)}
            </span>
          </div>
        )}
      </header>

      <WarningStrip insights={insights} />

      <ExactProposalsCard activity={activity} viewerMode={insights.viewerMode} />

      {history?.summary && (
        <section
          className="border-b border-border bg-card text-card-foreground"
          aria-label="Applicant history"
        >
          <div className="flex items-center justify-between gap-2 border-b border-border bg-muted px-4 py-2">
            <h2 className="text-xs font-semibold text-foreground">Applicant History</h2>
            <span className="text-right text-xs tabular-nums text-muted-foreground">
              {historyTrackingLabel}
            </span>
          </div>
          <div className="px-4 py-3">
            <ApplicantHistoryChart captures={historyCaptures} />
            <div
              className={cn(
                'mt-3 grid divide-x divide-border border-t border-border pt-2.5 text-center',
                historyMetricGridClass,
              )}
            >
              {history.summary.firstSeenDelta !== null && (
                <MetricCell
                  label="Total growth"
                  value={`${history.summary.firstSeenDelta > 0 ? '↑ +' : ''}${formatNumber(history.summary.firstSeenDelta)}`}
                />
              )}
              {history.summary.recentDelta !== null && (
                <MetricCell
                  label="Since last check"
                  value={`${history.summary.recentDelta > 0 ? '↑ +' : ''}${formatNumber(history.summary.recentDelta)}`}
                />
              )}
              {history.velocity !== null && (
                <MetricCell label="Proposals/hour" value={history.velocity.toFixed(1)} />
              )}
              {history.summary.firstSeenDelta === null &&
                history.summary.recentDelta === null &&
                history.velocity === null && (
                  <span className="col-span-full text-xs text-muted-foreground">No trend yet</span>
                )}
            </div>
          </div>
        </section>
      )}

      {insights.viewerMode === 'authenticated' && history && (
        <ConversionSummary stats={history.conversion} />
      )}

      <ClientTrackRecordCard client={client} />

      {insights.viewerMode === 'visitor' && (
        <VisitorQualifications restrictions={job.restrictions} />
      )}

      {insights.viewerMode === 'authenticated' && history && (
        <section
          className="border-b border-border bg-card text-card-foreground"
          aria-labelledby="pay-profile-heading"
        >
          <div className="flex items-center gap-1.5 border-b border-border bg-muted px-4 py-2">
            <BuildingIcon className="size-3.5 text-muted-foreground" />
            <h2 id="pay-profile-heading" className="text-xs font-semibold text-foreground">
              Client Pay Profile
            </h2>
          </div>
          <div className="divide-y divide-border px-4">
            <LedgerRow
              label="Typical Fixed Payment"
              value={formatMoney(history.payProfile.medianRecentFixedPayment, 'USD')}
            />
            <LedgerRow
              label="Average Fixed Payment"
              value={formatMoney(history.payProfile.averageRecentFixedPayment, 'USD')}
            />
            <LedgerRow
              label="Historical Hourly"
              value={
                history.payProfile.historicalHourlyRates
                  ? history.payProfile.historicalHourlyRates
                      .map((rate) => `${formatMoney(rate, 'USD')}/hr`)
                      .join(' · ')
                  : 'Not available'
              }
            />
          </div>
        </section>
      )}

      <FitSection insights={insights} personalization={personalization} />

      <AvailableTail insights={insights} clientHistory={clientHistory} />
    </div>
  );
}
