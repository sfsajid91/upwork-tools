import { cn } from 'cn';
import { AlertTriangle, Building2, Star, Target } from 'lucide-react';
import type { ComponentProps } from 'react';
import { ChevronDownIcon as AnimatedChevronDownIcon } from '@/components/icons/chevron-down';
import { CircleCheckIcon } from '@/components/icons/circle-check';
import { ClockIcon as AnimatedClockIcon } from '@/components/icons/clock';
import { ExternalLinkIcon as AnimatedExternalLinkIcon } from '@/components/icons/external-link';
import { LockIcon as AnimatedLockIcon } from '@/components/icons/lock';
import { MapPinIcon as AnimatedMapPinIcon } from '@/components/icons/map-pin';
import { MoonIcon as AnimatedMoonIcon } from '@/components/icons/moon';
import { RadioIcon } from '@/components/icons/radio';
import { SettingsIcon as AnimatedSettingsIcon } from '@/components/icons/settings';
import { ShieldCheckIcon as AnimatedShieldCheckIcon } from '@/components/icons/shield-check';
import { SunIcon as AnimatedSunIcon } from '@/components/icons/sun';
import { SunMoonIcon } from '@/components/icons/sun-moon';

export type IconProps = ComponentProps<'svg'>;
export type AnimatedIconProps = {
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
};

export function ShieldCheckIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedShieldCheckIcon className={cn('size-3.5', className)} {...props} />;
}

export function StarIcon({ className, ...props }: IconProps) {
  return <Star className={cn('size-3.5', className)} {...props} />;
}

export function ClockIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedClockIcon className={cn('size-3.5', className)} {...props} />;
}

export function MapPinIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedMapPinIcon className={cn('size-3.5', className)} {...props} />;
}

export function AlertTriangleIcon({ className, ...props }: IconProps) {
  return <AlertTriangle className={cn('size-4', className)} {...props} />;
}

export function ChevronDownIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedChevronDownIcon className={cn('size-4', className)} {...props} />;
}

export function CheckCircleIcon({ className, ...props }: AnimatedIconProps) {
  return <CircleCheckIcon className={cn('size-3.5', className)} {...props} />;
}

export function LockIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedLockIcon className={cn('size-3', className)} {...props} />;
}

export function BuildingIcon({ className, ...props }: IconProps) {
  return <Building2 className={cn('size-3.5', className)} {...props} />;
}

export function TargetIcon({ className, ...props }: IconProps) {
  return <Target className={cn('size-3.5', className)} {...props} />;
}

export function RadarIcon({ className, ...props }: AnimatedIconProps) {
  return <RadioIcon className={cn('size-6', className)} {...props} />;
}

export function SunIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedSunIcon className={cn('size-3.5', className)} {...props} />;
}

export function MoonIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedMoonIcon className={cn('size-3.5', className)} {...props} />;
}

export function MonitorIcon({ className, ...props }: AnimatedIconProps) {
  return <SunMoonIcon className={cn('size-3.5', className)} {...props} />;
}

export function SettingsIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedSettingsIcon className={cn('size-3.5', className)} {...props} />;
}

export function ExternalLinkIcon({ className, ...props }: AnimatedIconProps) {
  return <AnimatedExternalLinkIcon className={cn('size-3', className)} {...props} />;
}
