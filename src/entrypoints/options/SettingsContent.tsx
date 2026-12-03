import { type FormEvent, type RefObject, useMemo } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty';
import { ItemGroup } from '@/components/ui/item';
import { Separator } from '@/components/ui/separator';
import { TooltipProvider } from '@/components/ui/tooltip';
import type { PortfolioEntry, WatchlistRecord } from '../../lib/storage';
import type { ThemeMode } from '../../lib/theme';
import { splitList } from './App';
import { DataSection } from './DataSection';
import { PortfolioDraftForm, PortfolioItemCard, type PortfolioDraft } from './PortfolioComponents';
import { ProfileSection } from './ProfileSection';
import { SettingsCard, SettingsHeader, SettingsNav, type Status } from './SettingsComponents';
import { AlertCircleIcon, BriefcaseIcon, RotateCcwIcon } from './SettingsIcons';
import { WatchlistSection } from './WatchlistSection';

export interface SettingsContentProps {
  loading: boolean;
  loadFailed: boolean;
  onRetryLoad: () => void | Promise<void>;
  skills: string;
  setSkills: (skills: string) => void;
  fallbackRate: string;
  setFallbackRate: (rate: string) => void;
  fallbackRateError: string | null;
  profileDisabled: boolean;
  saveProfile: (event: FormEvent<HTMLFormElement>) => void;
  profileStatus: Status;
  portfolio: PortfolioEntry[];
  portfolioDisabled: boolean;
  startNewPortfolioEntry: () => void;
  cancelPortfolioEdit: () => void;
  editPortfolioEntry: (index: number) => void;
  deletePortfolioEntry: (index: number) => void | Promise<void>;
  portfolioDraft: PortfolioDraft;
  setPortfolioDraft: (draft: PortfolioDraft) => void;
  portfolioTitleError: string | null;
  portfolioUrlError: string | null;
  portfolioTitleRef?: RefObject<HTMLInputElement | null>;
  editingIndex: number | null;
  savePortfolioEntry: (event: FormEvent<HTMLFormElement>) => void;
  portfolioStatus: Status;
  watchlist: WatchlistRecord[];
  watchlistDisabled: boolean;
  removeWatchlistJob: (jobId: string) => void | Promise<void>;
  watchlistStatus: Status;
  clearDataDisabled: boolean;
  clearLocalData: (skipConfirm?: boolean) => void | Promise<void>;
  clearPending: boolean;
  clearStatus: Status;
  themeMode?: ThemeMode;
  onToggleTheme?: () => void;
}

export function SettingsContent({
  loading,
  loadFailed,
  onRetryLoad,
  skills,
  setSkills,
  fallbackRate,
  setFallbackRate,
  fallbackRateError,
  profileDisabled,
  saveProfile,
  profileStatus,
  portfolio,
  portfolioDisabled,
  startNewPortfolioEntry,
  cancelPortfolioEdit,
  editPortfolioEntry,
  deletePortfolioEntry,
  portfolioDraft,
  setPortfolioDraft,
  portfolioTitleError,
  portfolioUrlError,
  portfolioTitleRef,
  editingIndex,
  savePortfolioEntry,
  portfolioStatus,
  watchlist,
  watchlistDisabled,
  removeWatchlistJob,
  watchlistStatus,
  clearDataDisabled,
  clearLocalData,
  clearPending,
  clearStatus,
  themeMode,
  onToggleTheme,
}: SettingsContentProps) {
  const parsedSkills = useMemo(() => splitList(skills), [skills]);

  return (
    <TooltipProvider delay={200}>
      <main
        aria-busy={loading}
        className="min-h-screen bg-background px-4 py-6 text-foreground antialiased sm:px-8 sm:py-10"
      >
        <div className="mx-auto max-w-4xl">
          <SettingsHeader themeMode={themeMode} onToggleTheme={onToggleTheme} />

          <SettingsNav
            skillsCount={parsedSkills.length}
            portfolioCount={portfolio.length}
            watchlistCount={watchlist.length}
          />

          <div className="mt-6 space-y-6">
            {loading && (
              <p role="status" aria-live="polite" className="text-muted-foreground text-xs">
                Loading saved settings from local storage…
              </p>
            )}

            {loadFailed && (
              <Alert variant="destructive">
                <AlertCircleIcon className="size-4" />
                <AlertTitle>Could not read local settings</AlertTitle>
                <AlertDescription>
                  Your saved profile, portfolio, and watchlist were not loaded. Changes are disabled
                  until storage can be read.
                </AlertDescription>
                <AlertAction>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => void onRetryLoad()}
                  >
                    <RotateCcwIcon className="size-3" />
                    <span>Try again</span>
                  </Button>
                </AlertAction>
              </Alert>
            )}

            <ProfileSection
              skills={skills}
              setSkills={setSkills}
              fallbackRate={fallbackRate}
              setFallbackRate={setFallbackRate}
              fallbackRateError={fallbackRateError}
              profileDisabled={profileDisabled}
              saveProfile={saveProfile}
              profileStatus={profileStatus}
            />

            <SettingsCard
              id="portfolio"
              headingId="portfolio-heading"
              title="Portfolio"
              description="Entries stay local. URLs are stored as text and never opened or fetched in the background."
              icon={BriefcaseIcon}
              badge={
                portfolio.length > 0 ? (
                  <Badge variant="neutral">
                    <span className="tabular-nums">{portfolio.length}</span>
                  </Badge>
                ) : null
              }
              actions={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={startNewPortfolioEntry}
                  disabled={portfolioDisabled}
                >
                  Add entry
                </Button>
              }
            >
              {loadFailed ? (
                <Alert variant="destructive">
                  <AlertCircleIcon className="size-4" />
                  <AlertDescription>
                    Portfolio entries could not be loaded from local storage. Use Try again at the
                    top of this page.
                  </AlertDescription>
                </Alert>
              ) : portfolio.length > 0 ? (
                <ItemGroup aria-label="Saved portfolio entries">
                  {portfolio.map((entry, index) => (
                    <PortfolioItemCard
                      key={`${entry.title}:${entry.url ?? ''}:${entry.skills.join(',')}:${entry.tags.join(',')}`}
                      entry={entry}
                      index={index}
                      isEditing={editingIndex === index}
                      disabled={portfolioDisabled}
                      onEdit={editPortfolioEntry}
                      onDelete={deletePortfolioEntry}
                    />
                  ))}
                </ItemGroup>
              ) : (
                <Empty variant="ledger">
                  <EmptyHeader>
                    <EmptyTitle>No portfolio entries yet</EmptyTitle>
                    <EmptyDescription>
                      Add projects below to match your past work against job skills and tags
                      locally.
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              )}

              <Separator className="my-5" />

              <PortfolioDraftForm
                draft={portfolioDraft}
                onChangeDraft={setPortfolioDraft}
                editingIndex={editingIndex}
                disabled={portfolioDisabled}
                onSubmit={savePortfolioEntry}
                onCancel={cancelPortfolioEdit}
                status={portfolioStatus}
                titleError={portfolioTitleError}
                urlError={portfolioUrlError}
                titleInputRef={portfolioTitleRef}
              />
            </SettingsCard>

            <WatchlistSection
              watchlist={watchlist}
              watchlistDisabled={watchlistDisabled}
              loadFailed={loadFailed}
              removeWatchlistJob={removeWatchlistJob}
              watchlistStatus={watchlistStatus}
            />

            <DataSection
              clearDataDisabled={clearDataDisabled}
              clearLocalData={clearLocalData}
              clearPending={clearPending}
              clearStatus={clearStatus}
            />
          </div>
        </div>
      </main>
    </TooltipProvider>
  );
}
