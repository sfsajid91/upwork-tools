import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from 'cn';
import type { ThemeMode } from '../../lib/theme';
import { ThemeToggle } from './PopupComponents';
import { AlertTriangleIcon, RadarIcon, ShieldCheckIcon } from './PopupIcons';

export function EmptyState({
  title,
  copy,
  tone = 'default',
  themeMode,
  onToggleTheme,
  onRetry,
}: {
  title: string;
  copy: string;
  tone?: 'default' | 'error';
  themeMode?: ThemeMode;
  onToggleTheme?: () => void;
  onRetry?: () => void;
}) {
  return (
    <section className="flex min-h-[472px] flex-col justify-between bg-background text-foreground">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
        {themeMode && onToggleTheme && (
          <div className="mb-4 flex w-full justify-end">
            <ThemeToggle mode={themeMode} onToggle={onToggleTheme} />
          </div>
        )}

        <div
          className={cn(
            'mb-4 flex size-11 items-center justify-center rounded-lg border',
            tone === 'error'
              ? 'border-destructive-border bg-destructive-surface text-destructive'
              : 'border-success-border bg-success-surface text-primary',
          )}
          aria-hidden="true"
        >
          {tone === 'error' ? (
            <AlertTriangleIcon className="size-5" />
          ) : (
            <RadarIcon className="size-5" />
          )}
        </div>

        <h1 className="text-base font-bold tracking-tight text-foreground">{title}</h1>
        <p
          className="mt-1.5 max-w-[32ch] text-xs leading-relaxed text-muted-foreground"
          role="status"
          aria-live="polite"
        >
          {copy}
        </p>

        {onRetry && (
          <div className="mt-4">
            <Button type="button" variant="outline" size="sm" onClick={onRetry}>
              Retry
            </Button>
          </div>
        )}
      </div>

      {tone === 'default' && (
        <div className="border-t border-border bg-card px-4 py-3.5 text-left">
          <h2 className="text-xs font-semibold text-foreground">How it works</h2>
          <ol className="mt-2 m-0 list-decimal space-y-1.5 pl-4 text-xs text-muted-foreground">
            <li>Open any job post on Upwork.</li>
            <li>Let the page finish loading its details.</li>
            <li>Open this popup for instant local job signals.</li>
          </ol>
        </div>
      )}

      <div className="flex items-center justify-center gap-1.5 border-t border-border bg-muted px-4 py-2.5 text-xs text-muted-foreground">
        <ShieldCheckIcon className="size-3.5 text-primary" />
        <span>100% Local session data · No duplicate requests</span>
      </div>
    </section>
  );
}

export function LoadingState({
  themeMode,
  onToggleTheme,
}: {
  themeMode?: ThemeMode;
  onToggleTheme?: () => void;
}) {
  return (
    <section
      className="flex min-h-[472px] flex-col bg-background text-foreground"
      aria-busy="true"
      aria-label="Loading job insights"
    >
      <div className="border-b border-border bg-background px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-5 w-16" />
          <div className="flex items-center gap-1.5">
            {themeMode && onToggleTheme && (
              <ThemeToggle mode={themeMode} onToggle={onToggleTheme} />
            )}
            <Skeleton className="h-6 w-16" />
          </div>
        </div>
        <Skeleton className="mt-2.5 h-5 w-5/6" />
        <Skeleton className="mt-2 h-3.5 w-3/5" />
      </div>

      <div className="border-b border-border bg-card px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="mt-3 flex items-end justify-between">
          <Skeleton className="h-10 w-20" />
          <Skeleton className="h-8 w-24" />
        </div>
        <div className="mt-3.5 grid grid-cols-3 gap-3 border-t border-border pt-3">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
      </div>

      <div className="border-b border-border bg-muted px-4 py-2">
        <Skeleton className="h-4 w-36" />
      </div>
      <div className="divide-y divide-border bg-card px-4">
        <div className="flex items-center justify-between py-2.5">
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-3.5 w-20" />
        </div>
        <div className="flex items-center justify-between py-2.5">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-3.5 w-24" />
        </div>
        <div className="flex items-center justify-between py-2.5">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-3.5 w-16" />
        </div>
        <div className="flex items-center justify-between py-2.5">
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-3.5 w-20" />
        </div>
      </div>
    </section>
  );
}
