import { cn } from 'cn';
import { type KeyboardEvent, useId, useRef, useState } from 'react';
import { formatNumber, formatRelativeCaptureTime } from '../../lib/format';
import type { JobHistoryCapture } from '../../lib/protocol';

interface ChartPoint {
  capture: JobHistoryCapture;
  applicants: number;
  delta: number;
  key: string;
}

function formatDeltaLabel(delta: number): string {
  return delta > 0 ? `+${formatNumber(delta)}` : formatNumber(delta);
}

function buildChartPoints(captures: JobHistoryCapture[]): ChartPoint[] {
  const valid = captures.flatMap((capture) =>
    typeof capture?.applicants === 'number' && Number.isFinite(capture.applicants)
      ? [{ capture, applicants: capture.applicants }]
      : [],
  );

  return valid.map((item, index) => {
    const previousApplicants = valid[index - 1]?.applicants ?? item.applicants;
    return {
      capture: item.capture,
      applicants: item.applicants,
      delta: index === 0 ? 0 : item.applicants - previousApplicants,
      key: `${item.capture.capturedAt}-${item.applicants}-${index}`,
    };
  });
}

export function resolveNextChartIndex(
  currentIndex: number,
  total: number,
  key: string,
): number | null {
  if (total <= 0) return null;
  if (key === 'ArrowLeft') return Math.max(0, currentIndex - 1);
  if (key === 'ArrowRight') return Math.min(total - 1, currentIndex + 1);
  if (key === 'Home') return 0;
  if (key === 'End') return total - 1;
  if (key === 'Enter' || key === ' ') return Math.max(0, Math.min(total - 1, currentIndex));
  return null;
}

export function ApplicantHistoryChart({
  captures,
  initialSelectedIndex,
}: {
  captures: JobHistoryCapture[];
  initialSelectedIndex?: number;
}) {
  const points = buildChartPoints(captures);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const pointRefs = useRef<Array<SVGGElement | null>>([]);
  const gradientId = useId();

  if (points.length === 0) {
    return (
      <p className="py-4 text-center text-xs text-muted-foreground">
        Applicant counts are not available for these captures.
      </p>
    );
  }

  const defaultIndex =
    initialSelectedIndex !== undefined && Number.isInteger(initialSelectedIndex)
      ? Math.max(0, Math.min(points.length - 1, initialSelectedIndex))
      : points.length - 1;
  const matchedIndex =
    selectedKey === null ? -1 : points.findIndex((point) => point.key === selectedKey);
  const activeIndex = matchedIndex >= 0 ? matchedIndex : defaultIndex;
  const activePoint = points[activeIndex];

  const chartWidth = 320;
  const chartHeight = 104;
  const padding = 14;
  const baselineY = chartHeight - padding;
  const plotBottomY = baselineY - 8;
  const maxApplicants = Math.max(...points.map((point) => point.applicants), 0);
  const minApplicants = Math.min(...points.map((point) => point.applicants), maxApplicants);
  const applicantRange = maxApplicants - minApplicants;

  const xFor = (index: number): number =>
    points.length === 1
      ? chartWidth / 2
      : padding + (index / (points.length - 1)) * (chartWidth - padding * 2);

  const yFor = (applicants: number): number =>
    applicantRange === 0
      ? (padding + plotBottomY) / 2
      : padding + ((maxApplicants - applicants) / applicantRange) * (plotBottomY - padding);

  const linePath = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${xFor(index)} ${yFor(point.applicants)}`)
    .join(' ');
  const areaPath =
    points.length > 1
      ? `${linePath} L ${xFor(points.length - 1)} ${baselineY} L ${xFor(0)} ${baselineY} Z`
      : '';

  const firstPoint = points[0];
  const latestPoint = points.at(-1);

  const selectIndex = (nextIndex: number, shouldFocus = false) => {
    const bounded = Math.max(0, Math.min(points.length - 1, nextIndex));
    const target = points[bounded];
    if (!target) return;
    setSelectedKey(target.key);
    if (shouldFocus) {
      pointRefs.current[bounded]?.focus();
    }
  };

  const handlePointKeyDown = (index: number, event: KeyboardEvent<SVGGElement>) => {
    const nextIndex = resolveNextChartIndex(index, points.length, event.key);
    if (nextIndex === null) return;
    event.preventDefault();
    selectIndex(nextIndex, event.key !== 'Enter' && event.key !== ' ');
  };

  return (
    <div className="mt-2">
      {/* biome-ignore lint/a11y/useSemanticElements: SVG chart uses role="group" to expose interactive child points */}
      <svg
        className="h-auto w-full overflow-visible text-primary"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        role="group"
        aria-label={`Proposal count progression across ${points.length} captures`}
      >
        <title>Proposal count progression across captures</title>
        <desc>Each point shows the captured proposal count and change from the prior point.</desc>
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1={padding}
          x2={chartWidth - padding}
          y1={baselineY}
          y2={baselineY}
          className="stroke-border"
          strokeWidth="1"
        />
        {areaPath && <path d={areaPath} fill={`url(#${gradientId})`} stroke="none" />}
        {points.length > 1 && (
          <path
            d={linePath}
            fill="none"
            className="stroke-current"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
        {points.map((point, index) => {
          const cx = xFor(index);
          const cy = yFor(point.applicants);
          const isSelected = index === activeIndex;
          const deltaLabel = formatDeltaLabel(point.delta);
          const relativeTime = formatRelativeCaptureTime(point.capture.capturedAt);
          const captureLabel = `Capture ${relativeTime}: ${formatNumber(point.applicants)} proposals (${deltaLabel})`;

          return (
            // biome-ignore lint/a11y/useSemanticElements: SVG data point requires interactive group with role="button"
            <g
              key={point.key}
              ref={(node) => {
                pointRefs.current[index] = node;
              }}
              role="button"
              tabIndex={isSelected ? 0 : -1}
              aria-label={captureLabel}
              aria-pressed={isSelected}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-ring"
              onMouseEnter={() => selectIndex(index)}
              onClick={() => selectIndex(index)}
              onFocus={() => selectIndex(index)}
              onKeyDown={(event) => handlePointKeyDown(index, event)}
            >
              <circle cx={cx} cy={cy} r="10" className="fill-transparent" />
              {isSelected && (
                <circle
                  cx={cx}
                  cy={cy}
                  r="6.5"
                  fill="none"
                  className="stroke-primary/35"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              <circle
                cx={cx}
                cy={cy}
                r={isSelected ? '4' : '3'}
                className={cn(isSelected ? 'fill-primary stroke-card' : 'fill-card stroke-current')}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              >
                <title>{captureLabel}</title>
              </circle>
            </g>
          );
        })}
      </svg>

      {activePoint && (
        <div
          className="mt-2 flex items-center justify-between gap-2 border-t border-border pt-2 text-xs tabular-nums"
          role="status"
          aria-live="polite"
        >
          <span className="font-semibold text-foreground">
            {`Capture: ${formatNumber(activePoint.applicants)} proposals · ${formatRelativeCaptureTime(activePoint.capture.capturedAt)} (${formatDeltaLabel(activePoint.delta)})`}
          </span>
        </div>
      )}

      {firstPoint && latestPoint && points.length > 1 && (
        <div className="mt-1 flex items-center justify-between gap-2 text-xs tabular-nums text-muted-foreground">
          <span>
            {formatNumber(firstPoint.applicants)} proposals ·{' '}
            {formatRelativeCaptureTime(firstPoint.capture.capturedAt)}
          </span>
          <span className="text-right">
            {formatNumber(latestPoint.applicants)} proposals ·{' '}
            {formatRelativeCaptureTime(latestPoint.capture.capturedAt)}
          </span>
        </div>
      )}

      <p className="mt-1 text-xs text-muted-foreground">
        {points.length === 1
          ? 'First capture recorded · Hover, tap, or use arrow keys to inspect captures'
          : 'Hover, tap, or use arrow keys to inspect captures'}
      </p>
    </div>
  );
}
