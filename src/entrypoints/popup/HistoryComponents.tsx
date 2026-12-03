import { Badge } from '@/components/ui/badge';
import { formatMoney, formatRating } from '../../lib/format';
import type { ClientHistoryEntry, SimilarJob } from '../../lib/insights';
import { ChevronDownIcon, StarIcon } from './PopupIcons';

export function HistoryRow({ job }: { job: ClientHistoryEntry }) {
  const isHourly = job.type?.toUpperCase() === 'HOURLY';
  const typeTag = isHourly ? 'Hourly' : 'Fixed';
  const formattedAmount = job.amountPaid === null ? null : formatMoney(job.amountPaid, 'USD');
  const formattedRating = job.feedbackScore === null ? null : formatRating(job.feedbackScore);

  return (
    <li className="flex flex-col gap-1 py-2.5">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs leading-snug font-medium text-foreground line-clamp-2">
          {job.title ?? 'Untitled job'}
        </span>
        {formattedAmount && (
          <span className="shrink-0 text-xs font-semibold tabular-nums text-foreground">
            {formattedAmount}
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{typeTag}</span>
        {formattedRating && (
          <>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-medium tabular-nums text-foreground">
              <StarIcon className="size-3 fill-warning text-warning" />
              <span>{formattedRating}</span>
            </span>
          </>
        )}
        {job.status && (
          <>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{job.status.toLowerCase()}</span>
          </>
        )}
      </div>
    </li>
  );
}

export const DISCLOSURE_DETAILS_CLASS = 'group border-b border-border bg-card text-card-foreground';

export const DISCLOSURE_SUMMARY_CLASS =
  'flex cursor-pointer items-center justify-between gap-2 bg-muted px-3.5 py-2.5 text-xs font-semibold text-foreground select-none hover:bg-secondary group-open:border-b group-open:border-border';

export function HistoryDetails({
  title,
  jobs,
  badgeText,
  defaultOpen = false,
}: {
  title: string;
  jobs: ClientHistoryEntry[];
  badgeText?: string;
  defaultOpen?: boolean;
}) {
  if (jobs.length === 0) return null;

  return (
    <details className={DISCLOSURE_DETAILS_CLASS} open={defaultOpen}>
      <summary className={DISCLOSURE_SUMMARY_CLASS}>
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <span>{title}</span>
          {badgeText && <Badge variant="success">{badgeText}</Badge>}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Badge variant="neutral">{jobs.length}</Badge>
          <ChevronDownIcon className="size-3.5 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180" />
        </div>
      </summary>
      <div className="bg-card px-3.5">
        <ul className="m-0 list-none divide-y divide-border p-0" aria-label={title}>
          {jobs.map((job, index) => (
            <HistoryRow
              key={
                job.id ??
                `${job.title ?? 'untitled'}-${job.startedOn ?? index}-${job.amountPaid ?? 0}`
              }
              job={job}
            />
          ))}
        </ul>
      </div>
    </details>
  );
}

export function SimilarOpportunities({ jobs }: { jobs: SimilarJob[] }) {
  if (jobs.length === 0) return null;

  return (
    <details className={DISCLOSURE_DETAILS_CLASS} aria-label="Similar Opportunities">
      <summary className={DISCLOSURE_SUMMARY_CLASS}>
        <span>Similar Opportunities</span>
        <span className="flex shrink-0 items-center gap-2">
          <Badge variant="neutral">{jobs.length}</Badge>
          <ChevronDownIcon className="size-3.5 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180" />
        </span>
      </summary>
      <ul className="m-0 list-none divide-y divide-border bg-card px-3.5">
        {jobs.map((job, index) => (
          <li
            key={job.id ?? job.ciphertext ?? `${job.title ?? 'untitled'}-${index}`}
            className="py-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs leading-snug font-medium text-foreground">
                {job.title ?? 'Untitled job'}
              </span>
              <span className="shrink-0 text-xs font-semibold tabular-nums text-foreground">
                {formatMoney(job.amount, job.currency)}
              </span>
            </div>
            {job.skills.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {job.skills.map((skill) => (
                  <Badge key={skill} variant="neutral">
                    {skill}
                  </Badge>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
