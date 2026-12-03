import { BadgeAlertIcon } from '@/components/icons/badge-alert';
import { BookmarkIcon as AnimatedBookmarkIcon } from '@/components/icons/bookmark';
import { BriefcaseBusinessIcon } from '@/components/icons/briefcase-business';
import { CheckIcon as AnimatedCheckIcon } from '@/components/icons/check';
import { CircleCheckIcon } from '@/components/icons/circle-check';
import { CopyIcon as AnimatedCopyIcon } from '@/components/icons/copy';
import { DatabaseBackupIcon } from '@/components/icons/database-backup';
import { DeleteIcon } from '@/components/icons/delete';
import { ExternalLinkIcon as AnimatedExternalLinkIcon } from '@/components/icons/external-link';
import { MoonIcon as AnimatedMoonIcon } from '@/components/icons/moon';
import { PlusIcon as AnimatedPlusIcon } from '@/components/icons/plus';
import { RotateCCWIcon } from '@/components/icons/rotate-ccw';
import { SquarePenIcon } from '@/components/icons/square-pen';
import { SunIcon as AnimatedSunIcon } from '@/components/icons/sun';
import { SunMoonIcon } from '@/components/icons/sun-moon';
import { UserIcon as AnimatedUserIcon } from '@/components/icons/user';
import { XIcon as AnimatedXIcon } from '@/components/icons/x';

export function UserIcon({ className = 'size-4' }: { className?: string }) {
  return <AnimatedUserIcon className={className} aria-hidden="true" />;
}

export function BriefcaseIcon({ className = 'size-4' }: { className?: string }) {
  return <BriefcaseBusinessIcon className={className} aria-hidden="true" />;
}

export function BookmarkIcon({ className = 'size-4' }: { className?: string }) {
  return <AnimatedBookmarkIcon className={className} aria-hidden="true" />;
}

export function DatabaseIcon({ className = 'size-4' }: { className?: string }) {
  return <DatabaseBackupIcon className={className} aria-hidden="true" />;
}

export function TrashIcon({ className = 'size-3.5' }: { className?: string }) {
  return <DeleteIcon className={className} aria-hidden="true" />;
}

export function PlusIcon({ className = 'size-3.5' }: { className?: string }) {
  return <AnimatedPlusIcon className={className} aria-hidden="true" />;
}

export function PencilIcon({ className = 'size-3' }: { className?: string }) {
  return <SquarePenIcon className={className} aria-hidden="true" />;
}

export function ExternalLinkIcon({ className = 'size-3' }: { className?: string }) {
  return <AnimatedExternalLinkIcon className={className} aria-hidden="true" />;
}

export function CheckCircle2Icon({ className = 'size-4' }: { className?: string }) {
  return <CircleCheckIcon className={className} aria-hidden="true" />;
}

export function AlertCircleIcon({ className = 'size-4' }: { className?: string }) {
  return <BadgeAlertIcon className={className} aria-hidden="true" />;
}

export function CheckIcon({ className = 'size-3.5' }: { className?: string }) {
  return <AnimatedCheckIcon className={className} aria-hidden="true" />;
}

export function CopyIcon({ className = 'size-3.5' }: { className?: string }) {
  return <AnimatedCopyIcon className={className} aria-hidden="true" />;
}

export function RotateCcwIcon({ className = 'size-3.5' }: { className?: string }) {
  return <RotateCCWIcon className={className} aria-hidden="true" />;
}

export function XIcon({ className = 'size-3.5' }: { className?: string }) {
  return <AnimatedXIcon className={className} aria-hidden="true" />;
}

export function SunIcon({ className = 'size-3.5' }: { className?: string }) {
  return <AnimatedSunIcon className={className} aria-hidden="true" />;
}

export function MoonIcon({ className = 'size-3.5' }: { className?: string }) {
  return <AnimatedMoonIcon className={className} aria-hidden="true" />;
}

export function MonitorIcon({ className = 'size-3.5' }: { className?: string }) {
  return <SunMoonIcon className={className} aria-hidden="true" />;
}
