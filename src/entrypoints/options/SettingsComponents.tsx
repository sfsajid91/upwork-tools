import { cn } from 'cn';
import { Monitor, Moon, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { ThemeMode } from '../../lib/theme';
import {
  AlertCircleIcon,
  BookmarkIcon,
  BriefcaseIcon,
  CheckCircle2Icon,
  DatabaseIcon,
  UserIcon,
} from './SettingsIcons';

export type Status = { tone: 'success' | 'error'; message: string } | null;

export function ThemeToggle({ mode, onToggle }: { mode: ThemeMode; onToggle: () => void }) {
  const nextModeText =
    mode === 'dark' ? 'Switch to Light' : mode === 'light' ? 'Switch to System' : 'Switch to Dark';
  const label = `Theme: ${mode} (${nextModeText})`;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button type="button" variant="outline" size="sm" onClick={onToggle} aria-label={label} />
        }
      >
        {mode === 'dark' && <Moon className="size-3.5 text-primary" aria-hidden="true" />}
        {mode === 'light' && <Sun className="size-3.5 text-warning" aria-hidden="true" />}
        {mode === 'system' && (
          <Monitor className="size-3.5 text-muted-foreground" aria-hidden="true" />
        )}
        <span className="capitalize">{mode}</span>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
}

export function SettingsHeader({
  themeMode,
  onToggleTheme,
}: {
  themeMode?: ThemeMode;
  onToggleTheme?: () => void;
}) {
  return (
    <header className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        <p className="font-semibold text-muted-foreground text-xs tracking-tight">
          Upwork Tools <span aria-hidden="true">·</span> Local storage only
        </p>
        <h1 className="font-bold text-2xl text-foreground tracking-tight sm:text-3xl">Settings</h1>
        <p className="max-w-2xl text-muted-foreground text-sm leading-relaxed">
          Configure your local skills, fallback hourly rate, portfolio references, and saved jobs.
        </p>
      </div>
      {themeMode && onToggleTheme && (
        <div className="flex items-center sm:shrink-0">
          <ThemeToggle mode={themeMode} onToggle={onToggleTheme} />
        </div>
      )}
    </header>
  );
}

export function SettingsNav({
  skillsCount,
  portfolioCount,
  watchlistCount,
}: {
  skillsCount: number;
  portfolioCount: number;
  watchlistCount: number;
}) {
  const links = [
    { href: '#profile', label: 'Profile', icon: UserIcon, count: skillsCount },
    { href: '#portfolio', label: 'Portfolio', icon: BriefcaseIcon, count: portfolioCount },
    { href: '#watchlist', label: 'Watchlist', icon: BookmarkIcon, count: watchlistCount },
    { href: '#data', label: 'Data', icon: DatabaseIcon, count: null },
  ] as const;

  return (
    <nav
      aria-label="Settings sections"
      className="sticky top-0 z-30 -mx-4 border-border border-y bg-background/95 px-4 py-1.5 backdrop-blur-xs sm:-mx-8 sm:px-8"
    >
      <div className="mx-auto flex max-w-4xl items-center gap-0.5 overflow-x-auto sm:gap-1">
        {links.map(({ href, label, icon: Icon, count }) => (
          <a
            key={href}
            href={href}
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'sm' }),
              'shrink-0 px-2 text-foreground/80 hover:text-foreground sm:px-2.5',
            )}
          >
            <Icon className="hidden size-3.5 shrink-0 text-muted-foreground sm:inline-block" />
            <span>{label}</span>
            {count !== null && (
              <span className="font-normal text-muted-foreground text-xs tabular-nums">
                ({count})
              </span>
            )}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function SettingsCard({
  id,
  headingId,
  title,
  description,
  icon: Icon,
  badge,
  actions,
  children,
  variant = 'default',
}: {
  id: string;
  headingId: string;
  title: string;
  description: string;
  icon?: ({ className }: { className?: string }) => ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  variant?: 'default' | 'danger';
}) {
  const isDanger = variant === 'danger';

  return (
    <Card id={id} variant="ledger" aria-labelledby={headingId} className="scroll-mt-16">
      <CardHeader>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {Icon && (
              <Icon
                className={cn(
                  'size-4 shrink-0',
                  isDanger ? 'text-destructive' : 'text-muted-foreground',
                )}
              />
            )}
            <h2 id={headingId} className="font-semibold text-base text-foreground tracking-tight">
              {title}
            </h2>
            {badge}
          </div>
          <CardDescription>{description}</CardDescription>
        </div>
        {actions && <CardAction>{actions}</CardAction>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function SettingsStatusAlert({ status }: { status: Status }) {
  if (!status) return null;
  const isError = status.tone === 'error';

  return (
    <Alert
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      variant={isError ? 'destructive' : 'success'}
      className="mt-4"
    >
      {isError ? <AlertCircleIcon className="size-4" /> : <CheckCircle2Icon className="size-4" />}
      <AlertDescription>{status.message}</AlertDescription>
    </Alert>
  );
}
