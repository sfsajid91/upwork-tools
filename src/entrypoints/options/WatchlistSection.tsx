import { useEffect, useRef, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty';
import { Item, ItemActions, ItemContent, ItemGroup, ItemTitle } from '@/components/ui/item';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { formatMoney, formatRelativeCaptureTime } from '../../lib/format';
import type { WatchlistRecord } from '../../lib/storage';
import { SettingsCard, SettingsStatusAlert, type Status } from './SettingsComponents';
import {
  AlertCircleIcon,
  BookmarkIcon,
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  TrashIcon,
} from './SettingsIcons';

export interface WatchlistSectionProps {
  watchlist: WatchlistRecord[];
  watchlistDisabled: boolean;
  loadFailed: boolean;
  removeWatchlistJob: (jobId: string) => void | Promise<void>;
  watchlistStatus: Status;
}

export function WatchlistSection({
  watchlist,
  watchlistDisabled,
  loadFailed,
  removeWatchlistJob,
  watchlistStatus,
}: WatchlistSectionProps) {
  const [copiedJobId, setCopiedJobId] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<Status>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function handleCopyJobId(jobId: string) {
    if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(jobId);
      setCopiedJobId(jobId);
      setCopyStatus({ tone: 'success', message: `Copied job ID ${jobId}.` });
      copyTimerRef.current = setTimeout(() => {
        setCopiedJobId(null);
      }, 2000);
    } catch {
      setCopiedJobId(null);
      setCopyStatus({
        tone: 'error',
        message: 'Clipboard access was unavailable. Select and copy the job ID manually.',
      });
    }
  }

  return (
    <SettingsCard
      id="watchlist"
      headingId="watchlist-heading"
      title="Watchlist"
      description="Saved jobs stay on this device. Open a job page to review its latest insights."
      icon={BookmarkIcon}
      badge={
        watchlist.length > 0 ? (
          <Badge variant="neutral">
            <span className="tabular-nums">{watchlist.length}</span>
          </Badge>
        ) : null
      }
    >
      {loadFailed ? (
        <Alert variant="destructive">
          <AlertCircleIcon className="size-4" />
          <AlertDescription>
            Saved jobs could not be loaded from local storage. Use Try again at the top of this
            page.
          </AlertDescription>
        </Alert>
      ) : watchlist.length === 0 ? (
        <Empty variant="ledger">
          <EmptyHeader>
            <EmptyTitle>No saved jobs yet.</EmptyTitle>
            <EmptyDescription>
              Save jobs from the extension popup while viewing Upwork to track them here.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ItemGroup aria-label="Saved jobs">
          {watchlist.map((entry) => {
            const title = entry.job.title ?? 'Untitled job';
            const jobUrl = `https://www.upwork.com/jobs/${entry.jobId}`;
            const isCopied = copiedJobId === entry.jobId;
            const formattedBudget =
              entry.job.budgetAmount !== null
                ? `${formatMoney(entry.job.budgetAmount, entry.job.budgetCurrency)}${entry.job.type === 'hourly' ? '/hr' : ''}`
                : null;

            return (
              <Item
                key={entry.jobId}
                render={<li />}
                variant="ledger"
                size="ledger"
                className="flex-col items-start justify-between sm:flex-row sm:items-center"
              >
                <ItemContent className="min-w-0">
                  <ItemTitle>
                    <span>{title}</span>
                    {entry.job.type && (
                      <Badge variant="outline">
                        <span className="capitalize">{entry.job.type}</span>
                      </Badge>
                    )}
                    {formattedBudget && (
                      <Badge variant="neutral">
                        <span className="tabular-nums">{formattedBudget}</span>
                      </Badge>
                    )}
                  </ItemTitle>

                  <div className="flex flex-col items-start gap-1 text-muted-foreground text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={() => void handleCopyJobId(entry.jobId)}
                            aria-label={`Copy job ID ${entry.jobId} for ${title}`}
                          />
                        }
                      >
                        <span className="font-mono tabular-nums">{entry.jobId}</span>
                        {isCopied ? (
                          <CheckIcon className="size-3 text-primary" />
                        ) : (
                          <CopyIcon className="size-3" />
                        )}
                      </TooltipTrigger>
                      <TooltipContent side="top">
                        <p>{isCopied ? 'Copied' : 'Copy job ID'}</p>
                      </TooltipContent>
                    </Tooltip>

                    <span className="hidden sm:inline" aria-hidden="true">
                      ·
                    </span>

                    <span className="tabular-nums">
                      Saved{' '}
                      {Number.isFinite(entry.savedAt)
                        ? `${formatRelativeCaptureTime(entry.savedAt)} (${new Date(entry.savedAt).toLocaleDateString()})`
                        : 'date unavailable'}
                    </span>
                  </div>
                </ItemContent>

                <ItemActions className="shrink-0 self-end sm:self-center">
                  <a
                    href={jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${title} on Upwork`}
                    className={buttonVariants({
                      variant: 'outline',
                      size: 'xs',
                    })}
                  >
                    <span>Open</span>
                    <ExternalLinkIcon className="size-3" />
                  </a>

                  <Button
                    type="button"
                    variant="destructive"
                    size="xs"
                    onClick={() => void removeWatchlistJob(entry.jobId)}
                    disabled={watchlistDisabled}
                    aria-label={`Remove ${title} from watchlist`}
                  >
                    <TrashIcon className="size-3" />
                    <span>Remove</span>
                  </Button>
                </ItemActions>
              </Item>
            );
          })}
        </ItemGroup>
      )}
      <SettingsStatusAlert status={watchlistStatus ?? copyStatus} />
    </SettingsCard>
  );
}
