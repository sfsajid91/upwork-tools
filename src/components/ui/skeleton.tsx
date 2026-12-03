import { cn } from 'cn';

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        'rounded-md bg-foreground/15 motion-safe:animate-pulse dark:bg-foreground/20',
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
