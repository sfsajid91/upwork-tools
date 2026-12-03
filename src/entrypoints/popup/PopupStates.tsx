import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangleIcon, RadarIcon, ShieldCheckIcon } from './PopupIcons';

export function EmptyState({
  title,
  copy,
  tone = 'default',
  isRetrying = false,
  onRetry,
}: {
  title: string;
  copy: string;
  tone?: 'default' | 'error';
  isRetrying?: boolean;
  onRetry?: () => void;
}) {
  return (
    <section className="flex min-h-[472px] flex-1 flex-col justify-between bg-background text-foreground">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
        {tone === 'error' ? (
          <AlertTriangleIcon className="mb-3 size-5 text-destructive" />
        ) : (
          <RadarIcon className="mb-3 size-5 text-primary" />
        )}

        <div role="status">
          <h1 className="text-base font-bold tracking-tight text-foreground">{title}</h1>
          <p className="mt-1.5 max-w-[32ch] text-xs leading-relaxed text-muted-foreground">
            {copy}
          </p>
        </div>

        {onRetry && (
          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isRetrying}
              focusableWhenDisabled
              onClick={onRetry}
            >
              {isRetrying ? 'Checking this tab…' : 'Check this tab again'}
            </Button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-1.5 border-t border-border bg-muted px-4 py-2.5 text-xs text-muted-foreground">
        <ShieldCheckIcon className="size-3.5 text-primary" />
        <span>Stored on this device · No duplicate requests</span>
      </div>
    </section>
  );
}

export function LoadingState() {
  return (
    <section
      className="flex min-h-[472px] flex-1 flex-col bg-background text-foreground"
      aria-busy="true"
      aria-label="Loading job insights"
    >
      <div className="border-b border-border bg-background px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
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
      <div className="flex-1 divide-y divide-border bg-card px-4">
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
