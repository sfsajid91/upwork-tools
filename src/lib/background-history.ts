import { deriveApplicantMetrics } from '../lib/applicant-metrics';
import { aggregateConversionStats } from '../lib/conversion';
import {
  enforceHistoryRetention,
  listApplications,
  listJobSnapshots,
  openDatabase,
} from '../lib/database';
import { summarizeJobSnapshots } from '../lib/history';
import type { JobInsights } from '../lib/insights';
import { normalizeJobId } from '../lib/job-page';
import { deriveClientPayProfile } from '../lib/pay-profile';
import type { JobHistoryResponse } from '../lib/protocol';
import { calculateProposalVelocity } from '../lib/velocity';
import { HISTORY_RETENTION_DAYS } from './storage';

export const RETENTION_SWEEP_INTERVAL_MS = 15 * 60 * 1_000;
const DAY_MS = 24 * 60 * 60 * 1_000;

export interface BackgroundHistoryState {
  generation: number;
  removed: boolean;
}

export interface BackgroundHistoryDependencies {
  getTabState: (tabId: number) => BackgroundHistoryState;
  currentTabJobId: (tabId: number) => Promise<string | null>;
  readVerifiedSession: (tabId: number, currentJobId: string) => Promise<JobInsights | null>;
  now?: () => number;
  sweepRetention?: () => Promise<boolean>;
}

export function createJobHistoryReader({
  getTabState,
  currentTabJobId,
  readVerifiedSession,
  now = Date.now,
  sweepRetention = enforceHistoryRetention,
}: BackgroundHistoryDependencies) {
  let lastRetentionSweepAt = now();

  const maybeScheduleRetentionSweep = (currentNow: number): void => {
    if (currentNow - lastRetentionSweepAt < RETENTION_SWEEP_INTERVAL_MS) return;
    lastRetentionSweepAt = currentNow;
    void Promise.resolve()
      .then(() => sweepRetention())
      .catch(() => undefined);
  };

  return async function readJobHistory(
    tabId: number,
    jobId: string,
  ): Promise<JobHistoryResponse | null> {
    const state = getTabState(tabId);
    const generation = state.generation;
    try {
      const normalizedJobId = normalizeJobId(jobId);
      if (!normalizedJobId || (await currentTabJobId(tabId)) !== normalizedJobId) return null;
      if (state.removed || state.generation !== generation) return null;
      const database = await openDatabase();
      if (!database) return null;
      const [snapshots, insights, applications] = await Promise.all([
        listJobSnapshots(normalizedJobId),
        readVerifiedSession(tabId, normalizedJobId),
        listApplications(),
      ]);
      if (state.removed || state.generation !== generation) return null;
      const currentNow = now();
      maybeScheduleRetentionSweep(currentNow);
      const retentionCutoff = currentNow - HISTORY_RETENTION_DAYS * DAY_MS;
      const retainedSnapshots = snapshots.filter(
        (snapshot) =>
          typeof snapshot.capturedAt === 'number' &&
          Number.isFinite(snapshot.capturedAt) &&
          snapshot.capturedAt >= retentionCutoff,
      );
      const summary = summarizeJobSnapshots(retainedSnapshots, normalizedJobId);
      const payProfile = deriveClientPayProfile({
        client: insights?.client,
        history: insights?.history.recentJobs,
      });
      const conversion = aggregateConversionStats(applications);
      if (!summary) {
        return {
          jobId: normalizedJobId,
          captures: [],
          summary: null,
          velocity: null,
          payProfile,
          conversion,
        };
      }
      const metrics = deriveApplicantMetrics(summary.snapshots);
      const firstSeenApplicants =
        typeof summary.firstSeen?.applicants === 'number' &&
        Number.isFinite(summary.firstSeen.applicants) &&
        summary.firstSeen.applicants >= 0
          ? summary.firstSeen.applicants
          : null;
      return {
        jobId: normalizedJobId,
        captures: summary.snapshots.map(({ capturedAt, applicants }) => ({
          capturedAt,
          applicants,
        })),
        summary: {
          snapshotCount: summary.snapshots.length,
          latestApplicants: metrics.latestApplicantCount,
          firstSeenApplicants,
          firstSeenDelta: metrics.firstSeenDelta,
          recentDelta: metrics.recentDelta,
        },
        velocity: calculateProposalVelocity(
          summary.velocityBaseline?.applicants,
          summary.latest?.applicants,
          summary.velocityBaseline?.capturedAt,
          summary.latest?.capturedAt,
        ),
        payProfile,
        conversion,
      };
    } catch {
      return null;
    }
  };
}
