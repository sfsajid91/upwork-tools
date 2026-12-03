import { browser } from 'wxt/browser';
import { Button } from '@/components/ui/button';
import type { ThemeMode } from '../../lib/theme';
import { ThemeToggle } from './PopupComponents';
import { SettingsIcon } from './PopupIcons';

export function TopNav({
  themeMode,
  onToggleTheme,
}: {
  themeMode?: ThemeMode;
  onToggleTheme?: () => void;
}) {
  return (
    <header className="flex items-center justify-between gap-2 border-b border-border bg-muted px-4 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        <span className="truncate text-xs font-bold tracking-tight text-foreground">
          Upwork Tools
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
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
