import { Badge } from '@/components/ui/badge';
import {
  formatDate,
  formatMoney,
  formatNumber,
  formatPercent,
  formatRating,
} from '../../lib/format';
import type { JobInsights } from '../../lib/insights';
import { LedgerRow } from './PopupComponents';
import { BuildingIcon, CheckCircleIcon, MapPinIcon, StarIcon } from './PopupIcons';

export function ClientTrackRecordCard({ client }: { client: JobInsights['client'] }) {
  const location = [client.city, client.country].filter(Boolean).join(', ') || 'Not available';

  return (
    <section
      className="border-b border-border bg-card text-card-foreground"
      aria-labelledby="client-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-border bg-muted px-4 py-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <BuildingIcon className="size-3.5 shrink-0 text-muted-foreground" />
          <h2 id="client-heading" className="text-xs font-semibold text-foreground">
            Client Track Record
          </h2>
          {client.topClient && <Badge variant="success">Top Client</Badge>}
        </div>
        <span className="ml-auto inline-flex min-w-0 items-center gap-1 text-right text-xs text-muted-foreground">
          <MapPinIcon className="size-3 shrink-0" />
          <span>{location}</span>
        </span>
      </div>

      <div className="divide-y divide-border px-4">
        <LedgerRow
          label="Payment Status"
          value={
            client.paymentVerified === true ? (
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                <CheckCircleIcon className="size-3.5" />
                <span>Verified</span>
              </span>
            ) : client.paymentVerified === false ? (
              <span className="text-muted-foreground">Unverified</span>
            ) : (
              'Not available'
            )
          }
        />

        <LedgerRow
          label="Rating & Reviews"
          value={
            client.rating !== null ? (
              <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                <StarIcon className="size-3.5 fill-warning text-warning" />
                <span>{formatRating(client.rating)}</span>
              </span>
            ) : (
              'Not available'
            )
          }
          subvalue={
            client.feedbackCount !== null
              ? `(${formatNumber(client.feedbackCount)} reviews)`
              : undefined
          }
        />

        <LedgerRow
          label="Total Spend"
          value={formatMoney(client.totalCharges, 'USD')}
          accent={client.totalCharges !== null && client.totalCharges > 0}
        />

        <LedgerRow
          label="Hire Rate"
          value={formatPercent(client.hireRate)}
          accent={client.hireRate !== null && client.hireRate >= 50}
          subvalue={
            client.totalJobsWithHires !== null && client.jobsPosted !== null
              ? `${formatNumber(client.totalJobsWithHires)}/${formatNumber(client.jobsPosted)} jobs`
              : undefined
          }
        />

        <LedgerRow label="Avg Hourly Paid" value={formatMoney(client.averageHourlyRate, 'USD')} />

        <LedgerRow label="Member Since" value={formatDate(client.memberSince)} />
      </div>
    </section>
  );
}
