import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from 'cn';
import type { ReactNode } from 'react';
import type { ConversionStats } from '../../lib/conversion';
import { formatNumber, formatPercent } from '../../lib/format';
import type { JobInsights, JobWarning } from '../../lib/insights';
import type { PortfolioMatch } from '../../lib/portfolio-match';
import type { QualificationDetail } from '../../lib/qualification';
import type { ThemeMode } from '../../lib/theme';
import {
  AlertTriangleIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon,
} from './PopupIcons';
import {
  DISCLOSURE_DETAILS_CLASS,
  DISCLOSURE_SUMMARY_CLASS,
  HistoryDetails,
  HistoryRow,
  SimilarOpportunities,
} from './HistoryComponents';
export { HistoryDetails, HistoryRow, SimilarOpportunities };

export type WatchlistStatus =
  | { kind: 'saved' }
  | { kind: 'not-saved' }
  | { kind: 'unavailable'; reason: 'missing-id' | 'storage' };

export interface PopupPersonalization {
  fallbackHourlyRate: number | null;
  skillMatch: { matched: number; total: number; matchedSkills: string[] } | null;
  portfolioMatches: PortfolioMatch[];
}

export const EMPTY_POPUP_PERSONALIZATION: PopupPersonalization = {
  fallbackHourlyRate: null,
  skillMatch: null,
  portfolioMatches: [],
};

const WARNING_COPY: Record<JobWarning, string> = {
  'position-filled': 'Position already filled',
  'already-hired': 'Client already hired someone',
  'already-applied': 'Already applied to this job',
  'client-invited': 'Client invited you to apply',
};

export function ThemeToggle({ mode, onToggle }: { mode: ThemeMode; onToggle: () => void }) {
  const label =
    mode === 'dark'
      ? 'Theme: Dark (switch to Light)'
      : mode === 'light'
        ? 'Theme: Light (switch to System)'
        : 'Theme: System (switch to Dark)';

  return (
    <Button
      type="button"
      variant="outline"
      size="xs"
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      {mode === 'dark' && <MoonIcon className="text-primary" />}
      {mode === 'light' && <SunIcon className="text-warning" />}
      {mode === 'system' && <MonitorIcon className="text-muted-foreground" />}
      <span className="capitalize">{mode}</span>
    </Button>
  );
}

function isUnavailableValue(value: ReactNode): boolean {
  return value === 'Not available' || value === 'Not provided';
}

export function LedgerRow({
  label,
  value,
  subvalue,
  accent = false,
  muted,
}: {
  label: string;
  value: ReactNode;
  subvalue?: ReactNode;
  accent?: boolean;
  muted?: boolean;
}) {
  const isMuted = muted ?? isUnavailableValue(value);

  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <div className="ml-auto flex min-w-0 flex-wrap items-baseline justify-end gap-x-1.5 text-right tabular-nums">
        <span
          className={cn(
            isMuted
              ? 'font-normal text-muted-foreground'
              : accent
                ? 'font-semibold text-primary'
                : 'font-semibold text-foreground',
          )}
        >
          {value}
        </span>
        {subvalue && <span className="font-normal text-muted-foreground">{subvalue}</span>}
      </div>
    </div>
  );
}

export function MetricCell({
  label,
  value,
  subvalue,
  accent = false,
  muted,
  icon,
}: {
  label: string;
  value: ReactNode;
  subvalue?: ReactNode;
  accent?: boolean;
  muted?: boolean;
  icon?: ReactNode;
}) {
  const isMuted = muted ?? isUnavailableValue(value);

  return (
    <div className="flex flex-col items-center gap-0.5 px-1">
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span
          className={cn(
            'text-sm tracking-tight tabular-nums',
            isMuted
              ? 'font-normal text-muted-foreground'
              : accent
                ? 'font-bold text-primary'
                : 'font-bold text-foreground',
          )}
        >
          {value}
        </span>
        {subvalue && <span className="text-xs text-muted-foreground tabular-nums">{subvalue}</span>}
      </div>
    </div>
  );
}

export function WarningStrip({ insights }: { insights: JobInsights }) {
  const warnings = insights.warnings.map((warning) => {
    if (warning !== 'position-filled' || insights.job.status?.trim().toUpperCase() === 'FILLED') {
      return WARNING_COPY[warning];
    }

    const { totalHired, positionsToHire } = insights.activity;
    const hires = totalHired === 1 ? 'hire' : 'hires';
    const positions = positionsToHire === 1 ? 'position' : 'positions';
    return `${formatNumber(totalHired)} ${hires} for ${formatNumber(positionsToHire)} listed ${positions}`;
  });
  const restrictions = insights.job.restrictions;
  const hasContent = warnings.length > 0 || restrictions.length > 0;

  if (!hasContent) return null;

  return (
    <Alert variant="warning" appearance="band" aria-label="Important job notices">
      <AlertTriangleIcon />
      <AlertTitle>Important Notice</AlertTitle>
      <AlertDescription>
        {warnings.length > 0 && (
          <ul className="m-0 list-disc space-y-1 pl-4 text-xs marker:text-warning">
            {warnings.map((message) => (
              <li key={message} className="leading-snug font-medium tabular-nums">
                {message}
              </li>
            ))}
          </ul>
        )}

        {restrictions.length > 0 && (
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold">Requirements:</span>
            {restrictions.map((restriction) => (
              <Badge
                key={restriction}
                variant="warning"
                className="h-auto min-h-5 max-w-full whitespace-normal"
              >
                {restriction}
              </Badge>
            ))}
          </div>
        )}
      </AlertDescription>
    </Alert>
  );
}

export function QualificationDetails({ details }: { details: QualificationDetail[] }) {
  if (details.length === 0) return null;

  return (
    <details className={DISCLOSURE_DETAILS_CLASS}>
      <summary className={DISCLOSURE_SUMMARY_CLASS}>
        <span>Qualification details</span>
        <span className="flex shrink-0 items-center gap-2">
          <Badge variant="neutral">{details.length}</Badge>
          <ChevronDownIcon className="size-3.5 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180" />
        </span>
      </summary>
      <ul className="m-0 list-none divide-y divide-border bg-card px-3.5">
        {details.map((detail) => (
          <li
            key={`${detail.requirementName}:${detail.clientLabel}:${detail.freelancerLabel ?? ''}:${detail.matched}`}
            className="py-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                {detail.requirementName}
              </span>
              <span
                className={cn(
                  'shrink-0 text-xs font-semibold',
                  detail.matched ? 'text-primary' : 'text-destructive',
                )}
              >
                {detail.matched ? 'Matched' : 'Not matched'}
              </span>
            </div>
            <div className="mt-1 grid grid-cols-2 gap-x-3 text-xs leading-snug text-muted-foreground">
              <span>
                <span className="font-medium text-foreground">Client: </span>
                {detail.clientLabel}
              </span>
              <span>
                <span className="font-medium text-foreground">Freelancer: </span>
                {detail.freelancerLabel ?? detail.freelancerValue ?? 'Not available'}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}

function externalPortfolioUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.hostname.length > 0 && (url.protocol === 'http:' || url.protocol === 'https:')
      ? value
      : null;
  } catch {
    return null;
  }
}

export function PortfolioMatches({ matches }: { matches: PortfolioMatch[] }) {
  if (matches.length === 0) return null;

  return (
    <details className={DISCLOSURE_DETAILS_CLASS}>
      <summary className={DISCLOSURE_SUMMARY_CLASS}>
        <span>Matching portfolio work</span>
        <span className="flex shrink-0 items-center gap-2">
          <Badge variant="neutral">{matches.length}</Badge>
          <ChevronDownIcon className="size-3.5 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180" />
        </span>
      </summary>
      <ul className="m-0 list-none divide-y divide-border bg-card px-3.5">
        {matches.map((match) => {
          const overlapLabels = [
            ...match.titleOverlap.map((label: string) => `Title: ${label}`),
            ...match.skillOverlap.map((label: string) => `Skill: ${label}`),
            ...match.tagOverlap.map((label: string) => `Tag: ${label}`),
          ];
          const portfolioUrl = externalPortfolioUrl(match.url);
          return (
            <li
              key={`${match.title}:${match.url ?? ''}:${match.titleOverlap.join(',')}:${match.skillOverlap.join(',')}:${match.tagOverlap.join(',')}`}
              className="py-2.5"
            >
              {portfolioUrl ? (
                <a
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary/80"
                  href={portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{match.title}</span>
                  <ExternalLinkIcon className="size-3" />
                </a>
              ) : (
                <span className="block text-xs font-semibold text-foreground">{match.title}</span>
              )}
              <span className="mt-0.5 block text-xs text-muted-foreground">
                {overlapLabels.join(' · ')}
              </span>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export function ConversionSummary({ stats }: { stats: ConversionStats }) {
  // The tracker cannot observe a current-user interview yet; zero is unknown, not none.
  const interviewMetricsAvailable = stats.interviews > 0;
  return (
    <details className={DISCLOSURE_DETAILS_CLASS}>
      <summary className={DISCLOSURE_SUMMARY_CLASS}>
        <span>Your Application Outcomes</span>
        <ChevronDownIcon className="size-3.5 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180" />
      </summary>
      <div className="divide-y divide-border px-3.5">
        <LedgerRow label="Applications" value={formatNumber(stats.applications)} />
        <LedgerRow
          label="Interviews"
          value={interviewMetricsAvailable ? formatNumber(stats.interviews) : 'Not available'}
          subvalue={interviewMetricsAvailable ? undefined : 'Not tracked'}
        />
        <LedgerRow label="Hires" value={formatNumber(stats.hires)} />
        <LedgerRow
          label="Apply → Interview"
          value={
            interviewMetricsAvailable ? formatPercent(stats.applyToInterviewRate) : 'Not available'
          }
          subvalue={
            interviewMetricsAvailable
              ? `n=${formatNumber(stats.applyToInterviewDenominator)}`
              : 'Not tracked'
          }
        />
        <LedgerRow
          label="Interview → Hire"
          value={
            interviewMetricsAvailable ? formatPercent(stats.interviewToHireRate) : 'Not available'
          }
          subvalue={
            interviewMetricsAvailable
              ? `n=${formatNumber(stats.interviewToHireDenominator)}`
              : 'Not tracked'
          }
        />
      </div>
    </details>
  );
}

export function VisitorQualifications({ restrictions }: { restrictions: string[] }) {
  return (
    <section
      className="border-b border-border bg-card text-card-foreground"
      aria-labelledby="qualifications-heading"
    >
      <div className="border-b border-border bg-muted px-4 py-2">
        <h2 id="qualifications-heading" className="text-xs font-semibold text-foreground">
          Qualifications
        </h2>
      </div>
      <div className="px-4 py-3">
        {restrictions.length > 0 ? (
          <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {restrictions.map((restriction) => (
              <li key={restriction} className="min-w-0">
                <Badge variant="neutral" className="h-auto min-h-5 max-w-full whitespace-normal">
                  {restriction}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <span className="text-xs text-muted-foreground">Not available</span>
        )}
      </div>
    </section>
  );
}
