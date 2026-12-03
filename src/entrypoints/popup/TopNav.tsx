import { browser } from 'wxt/browser';
import { Button } from '@/components/ui/button';
import { cn } from 'cn';
import type { ThemeMode } from '../../lib/theme';
import { ThemeToggle, type WatchlistStatus } from './PopupComponents';
import { SettingsIcon, StarIcon } from './PopupIcons';

export interface TopNavWatchlistAction {
  jobId: string | null;
  status: WatchlistStatus;
  busy?: boolean;
  onToggle?: () => void | Promise<void>;
}

export function resolveEffectiveWatchlistStatus(
  jobId: string | null,
  status: WatchlistStatus,
): WatchlistStatus {
  const normalizedId = typeof jobId === 'string' && jobId.trim().length > 0 ? jobId.trim() : null;
  if (normalizedId === null && status.kind === 'not-saved') {
    return { kind: 'unavailable', reason: 'missing-id' };
  }
  return status;
}

export function getWatchlistStatusText(status: WatchlistStatus): string {
  if (status.kind === 'saved') return 'Saved locally';
  if (status.kind === 'unavailable') {
    return status.reason === 'missing-id'
      ? 'Unavailable without a job ID'
      : 'Local storage unavailable';
  }
  return 'Not saved';
}

function getWatchlistButtonLabel(status: WatchlistStatus): string {
  if (status.kind === 'saved') return 'Remove job from watchlist';
  if (status.kind === 'unavailable') return 'Watchlist unavailable';
  return 'Save job to watchlist';
}

function getWatchlistButtonText(isSaved: boolean, isBusy: boolean): string {
  if (isBusy) return isSaved ? 'Removing…' : 'Saving…';
  return isSaved ? 'Saved' : 'Save';
}

export function TopNav({
  themeMode,
  onToggleTheme,
  watchlistAction,
}: {
  themeMode?: ThemeMode;
  onToggleTheme?: () => void;
  watchlistAction?: TopNavWatchlistAction;
}) {
  const effectiveWatchlistStatus = watchlistAction
    ? resolveEffectiveWatchlistStatus(watchlistAction.jobId, watchlistAction.status)
    : null;
  const isWatchlistSaved = effectiveWatchlistStatus?.kind === 'saved';
  const isWatchlistUnavailable = effectiveWatchlistStatus?.kind === 'unavailable';
  const isWatchlistBusy = Boolean(watchlistAction?.busy);
  const canToggleWatchlist =
    watchlistAction !== undefined &&
    effectiveWatchlistStatus !== null &&
    !isWatchlistUnavailable &&
    watchlistAction.onToggle !== undefined;

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 border-b border-border bg-muted px-4 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        <span className="text-xs font-bold tracking-tight text-foreground">Upwork Tools</span>
      </div>
      <div className="ml-auto flex min-w-0 flex-wrap items-center gap-1.5">
        {watchlistAction && effectiveWatchlistStatus && (
          <>
            <Button
              type="button"
              variant={isWatchlistSaved || isWatchlistUnavailable ? 'outline' : 'default'}
              size="xs"
              aria-label={getWatchlistButtonLabel(effectiveWatchlistStatus)}
              title={getWatchlistButtonLabel(effectiveWatchlistStatus)}
              disabled={!canToggleWatchlist || isWatchlistBusy}
              focusableWhenDisabled={isWatchlistBusy}
              onClick={() => void watchlistAction.onToggle?.()}
            >
              <StarIcon
                className={cn(
                  isWatchlistSaved
                    ? 'fill-primary text-primary'
                    : isWatchlistUnavailable
                      ? 'text-muted-foreground'
                      : 'text-current',
                )}
              />
              <span>{getWatchlistButtonText(isWatchlistSaved, isWatchlistBusy)}</span>
            </Button>
            <span className="sr-only" role="status" aria-live="polite">
              {getWatchlistStatusText(effectiveWatchlistStatus)}
            </span>
          </>
        )}
        {themeMode && onToggleTheme && <ThemeToggle mode={themeMode} onToggle={onToggleTheme} />}
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => void browser.runtime.openOptionsPage()}
          aria-label="Settings"
          title="Settings"
        >
          <SettingsIcon />
          <span>Settings</span>
        </Button>
      </div>
    </header>
  );
}
