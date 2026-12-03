export function formatNumber(value: number | null): string {
  return value !== null && Number.isFinite(value)
    ? new Intl.NumberFormat().format(value)
    : 'Not available';
}

function resolveCurrencyCode(currency: string | null): string {
  return typeof currency === 'string' && /^[a-z]{3}$/i.test(currency)
    ? currency.toUpperCase()
    : 'USD';
}

export interface JobBudgetInput {
  budgetAmount: number | null;
  budgetCurrency: string | null;
  hourlyBudgetMin: number | null;
  hourlyBudgetMax: number | null;
}

export function formatMoney(amount: number | null, currency: string | null): string {
  if (amount === null || !Number.isFinite(amount)) return 'Not available';
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: resolveCurrencyCode(currency),
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatHourlyAmount(amount: number, currency: string | null): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: resolveCurrencyCode(currency),
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatHourlyRange(
  min: number | null,
  max: number | null,
  currency: string | null = null,
): string | null {
  const validMin = min !== null && Number.isFinite(min) && min > 0 ? min : null;
  const validMax = max !== null && Number.isFinite(max) && max > 0 ? max : null;

  if (validMin !== null && validMax !== null) {
    if (validMin === validMax) return `${formatHourlyAmount(validMin, currency)}/hr`;
    const [low, high] = validMin <= validMax ? [validMin, validMax] : [validMax, validMin];
    return `${formatHourlyAmount(low, currency)}–${formatHourlyAmount(high, currency)}/hr`;
  }
  if (validMin !== null) return `${formatHourlyAmount(validMin, currency)}+/hr`;
  if (validMax !== null) return `Up to ${formatHourlyAmount(validMax, currency)}/hr`;
  return null;
}

export function formatJobBudget(job: JobBudgetInput): string {
  if (job.budgetAmount !== null && Number.isFinite(job.budgetAmount) && job.budgetAmount > 0) {
    return formatMoney(job.budgetAmount, job.budgetCurrency);
  }
  const hourlyRange = formatHourlyRange(
    job.hourlyBudgetMin,
    job.hourlyBudgetMax,
    job.budgetCurrency,
  );
  if (hourlyRange !== null) return hourlyRange;
  if (job.budgetAmount !== null && Number.isFinite(job.budgetAmount) && job.budgetAmount >= 0) {
    return formatMoney(job.budgetAmount, job.budgetCurrency);
  }
  return 'Not provided';
}
export function formatTrackingSpan(startAt: number, endAt: number): string {
  if (!Number.isInteger(startAt) || !Number.isInteger(endAt) || startAt <= 0 || endAt < startAt) {
    return 'Tracking time unavailable';
  }
  const elapsedHours = (endAt - startAt) / 3_600_000;
  if (elapsedHours < 1 / 60) return 'Less than a minute';
  if (elapsedHours < 1) {
    const minutes = Math.round(elapsedHours * 60);
    return `${minutes} min`;
  }
  if (elapsedHours < 24) return `${elapsedHours.toFixed(1)} hrs`;
  const days = elapsedHours / 24;
  return `${days.toFixed(1)} days`;
}

export function formatPercent(value: number | null): string {
  return value === null || !Number.isFinite(value) ? 'Not available' : `${value.toFixed(1)}%`;
}

export function formatRating(value: number | null): string {
  return value === null || !Number.isFinite(value) ? 'Not available' : value.toFixed(2);
}

export function formatRateContext(value: number | null): string {
  return value === null || !Number.isFinite(value)
    ? 'Not available'
    : `~${value.toFixed(1)}× client average`;
}

export function formatJobStatus(value: string | null): string {
  if (!value) return 'Status not available';
  return value.toLowerCase() === 'filled'
    ? 'Filled'
    : value.toLowerCase() === 'open'
      ? 'Open'
      : value;
}

export function formatApplicationState(value: 'applied' | 'invited' | 'hired' | null): string {
  if (value === 'applied') return 'Already applied';
  if (value === 'invited') return 'Client invited you';
  if (value === 'hired') return 'Already hired';
  return 'No application signal';
}

export function formatDate(value: string | null): string {
  if (!value) return 'Not available';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Not available' : date.toLocaleDateString();
}

export function formatRelativeTime(value: string | null): string {
  if (!value) return 'Not available';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not available';
  const hours = Math.round((Date.now() - date.getTime()) / 3_600_000);
  if (hours < 1) return 'Less than an hour ago';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

export function formatRelativeCaptureTime(value: number, now = Date.now()): string {
  if (!Number.isFinite(value) || value <= 0 || !Number.isFinite(now)) return 'Not available';
  const elapsedMinutes = Math.max(0, now - value) / 60_000;
  if (elapsedMinutes < 1) return 'Just now';
  if (elapsedMinutes < 60) return `${Math.round(elapsedMinutes)}m ago`;
  const elapsedHours = elapsedMinutes / 60;
  if (elapsedHours < 24) return `${Math.round(elapsedHours)}h ago`;
  return `${Math.round(elapsedHours / 24)}d ago`;
}
