import { Badge } from '@/components/ui/badge';
import { formatNumber, formatPercent, formatRelativeTime } from '../../lib/format';
import type { JobInsights } from '../../lib/insights';
import { ClockIcon, LockIcon } from './PopupIcons';

export function ExactProposalsCard({
  activity,
  viewerMode,
}: {
  activity: JobInsights['activity'];
  viewerMode: JobInsights['viewerMode'];
}) {
  return (
    <section
      className="border-b border-border bg-card px-4 py-3.5 text-card-foreground"
      aria-labelledby="hero-proposals-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="hero-proposals-heading" className="text-xs font-semibold text-muted-foreground">
          Exact Proposals
        </h2>
        <Badge variant="neutral">
          <LockIcon />
          <span>{viewerMode === 'visitor' ? 'Public snapshot' : 'Authenticated'}</span>
        </Badge>
      </div>

      <div className="mt-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
        <div className="text-4xl leading-none font-extrabold tracking-tight tabular-nums text-foreground">
          {formatNumber(activity.exactProposals)}
        </div>
        {activity.interviewRate !== null && (
          <div className="ml-auto text-right">
            <span className="block text-xs text-muted-foreground">Invites ÷ proposals</span>
            <span className="text-base font-bold tabular-nums text-primary">
              {formatPercent(activity.interviewRate)}
            </span>
          </div>
        )}
      </div>

      <div className="mt-3.5 grid grid-cols-3 divide-x divide-border border-t border-border pt-3 text-center">
        <div className="flex flex-col items-center px-1">
          <span className="text-xs text-muted-foreground">Interview invites</span>
          <span className="mt-0.5 text-sm font-bold tabular-nums text-foreground">
            {formatNumber(activity.interviewed)}
          </span>
        </div>
        <div className="flex flex-col items-center px-1">
          <span className="text-xs text-muted-foreground">Hired</span>
          <span className="mt-0.5 text-sm font-bold tabular-nums text-foreground">
            {formatNumber(activity.totalHired)}
          </span>
        </div>
        <div className="flex flex-col items-center px-1">
          <span className="text-xs text-muted-foreground">Positions</span>
          <span className="mt-0.5 text-sm font-bold tabular-nums text-foreground">
            {formatNumber(activity.positionsToHire)}
          </span>
        </div>
      </div>

      {activity.lastBuyerActivity && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon className="size-3.5 shrink-0" />
            <span>Client active</span>
          </span>
          <span className="font-medium tabular-nums text-foreground">
            {formatRelativeTime(activity.lastBuyerActivity)}
          </span>
        </div>
      )}
    </section>
  );
}
