import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { SettingsCard, SettingsStatusAlert, type Status } from './SettingsComponents';
import { DatabaseIcon, TrashIcon } from './SettingsIcons';

export interface DataSectionProps {
  clearDataDisabled: boolean;
  clearLocalData: (skipConfirm?: boolean) => void | Promise<void>;
  clearPending: boolean;
  clearStatus: Status;
}

export function DataSection({
  clearDataDisabled,
  clearLocalData,
  clearPending,
  clearStatus,
}: DataSectionProps) {
  return (
    <SettingsCard
      id="data"
      headingId="clear-data-heading"
      title="Clear local data"
      description="Remove local history, jobs, applications, and watchlist data. Your profile, portfolio, and settings are preserved."
      icon={DatabaseIcon}
      variant="danger"
    >
      <div className="space-y-5">
        <div className="grid divide-y divide-border border-border border-y text-xs sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="space-y-1.5 py-3 sm:pr-4">
            <p className="font-semibold text-destructive">Removed from this device</p>
            <ul className="list-disc space-y-1 pl-4 text-foreground">
              <li>Captured job snapshots and applicant history</li>
              <li>Local application status logs</li>
              <li>Watchlist saved jobs</li>
            </ul>
          </div>
          <div className="space-y-1.5 py-3 sm:pl-4">
            <p className="font-semibold text-foreground">Preserved on this device</p>
            <ul className="list-disc space-y-1 pl-4 text-muted-foreground">
              <li>Profile skills and fallback hourly rate</li>
              <li>Portfolio entries, tags, and links</li>
              <li>Theme preference (Dark, Light, or System)</li>
            </ul>
          </div>
        </div>

        <div className="space-y-2">
          <AlertDialog>
            <AlertDialogTrigger
              render={
                <Button
                  type="button"
                  variant="destructive"
                  size="default"
                  disabled={clearDataDisabled}
                  aria-describedby="clear-data-help"
                  aria-busy={clearPending}
                />
              }
            >
              <TrashIcon className="size-4" />
              <span>{clearPending ? 'Clearing local data…' : 'Clear local data'}</span>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear local history and saved jobs?</AlertDialogTitle>
                <AlertDialogDescription>
                  This permanently deletes captured job snapshots, applicant history, application
                  logs, and watchlisted jobs from local browser storage. Your profile skills,
                  fallback hourly rate, portfolio entries, and theme preference are preserved.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive" onClick={() => void clearLocalData(true)}>
                  Clear local data
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <p id="clear-data-help" className="text-muted-foreground text-xs leading-relaxed">
            This clears extension job history immediately and cannot be undone.
          </p>
        </div>

        <SettingsStatusAlert status={clearStatus} />
      </div>
    </SettingsCard>
  );
}
