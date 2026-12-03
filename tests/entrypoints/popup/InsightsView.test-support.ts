import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { JobHistoryResponse } from '../../../src/lib/protocol';

export const visitorFixture = JSON.parse(
  readFileSync(
    fileURLToPath(new URL('../../fixtures/sample-visitor-job-details.json', import.meta.url)),
    'utf8',
  ),
);

export function samplePayload() {
  return {
    data: {
      jobAuthDetails: {
        topClient: true,
        opening: {
          job: {
            status: 'FILLED',
            postedOn: '2026-08-05T13:01:22.491Z',
            info: {
              id: 'job-1',
              title: 'Landing page backend with Cloudflare',
              type: 'FIXED',
              createdOn: '2026-08-05T13:01:22.491Z',
            },
            clientActivity: {
              totalApplicants: 38,
              totalInvitedToInterview: 4,
              totalHired: 1,
              numberOfPositionsToHire: 1,
              lastBuyerActivity: '2026-08-10T15:25:34.622Z',
            },
            budget: { amount: 400, currencyCode: 'USD' },
          },
          qualifications: {
            minJobSuccessScore: 90,
            prefEnglishSkill: 'FLUENT',
          },
        },
        buyer: {
          isPaymentMethodVerified: true,
          info: {
            location: { city: 'Oslo', country: 'Norway' },
            stats: {
              totalAssignments: 50,
              activeAssignmentsCount: 1,
              hoursCount: 7,
              feedbackCount: 40,
              score: 4.99,
              totalJobsWithHires: 49,
              totalCharges: { amount: 3393.46 },
            },
            jobs: { postedCount: 62 },
            avgHourlyJobsRate: { amount: 10.16 },
            company: { contractDate: '2009-10-04T00:00:00.000Z' },
          },
        },
        workHistory: [
          {
            status: 'CLOSED',
            startDate: '2026-07-21T00:34:12.125Z',
            totalCharge: 400,
            jobInfo: { id: 'history-1', title: 'Premium landing page design', type: 'FIXED' },
            feedback: { score: 5 },
          },
        ],
        currentUserInfo: {
          freelancerInfo: {
            applied: true,
            hourlyRate: { amount: 25 },
            qualificationsMatches: {
              matches: [
                {
                  qualification: 'EnglishLevel',
                  clientPreferred: '3',
                  clientPreferredLabel: 'Fluent',
                  freelancerValue: '3',
                  freelancerValueLabel: 'Fluent',
                  qualified: true,
                },
                {
                  qualification: 'MinimumJobSuccessScore',
                  clientPreferred: '90',
                  clientPreferredLabel: 'At least 90%',
                  freelancerValue: '70',
                  freelancerValueLabel: '70%',
                  qualified: false,
                },
              ],
            },
          },
        },
      },
    },
  };
}

export const historyFixture: JobHistoryResponse = {
  jobId: 'job-1',
  captures: [
    { capturedAt: 1_000, applicants: 4 },
    { capturedAt: 11_520_000, applicants: 6 },
  ],
  summary: {
    snapshotCount: 2,
    latestApplicants: 6,
    firstSeenApplicants: 4,
    firstSeenDelta: 2,
    recentDelta: 2,
  },
  velocity: 1.2,
  payProfile: {
    totalCharges: null,
    averageHourlyRate: null,
    medianRecentFixedPayment: null,
    averageRecentFixedPayment: null,
    historicalHourlyRates: null,
  },
  conversion: {
    applications: 0,
    interviews: 0,
    hires: 0,
    applyToInterviewRate: null,
    applyToInterviewDenominator: 0,
    interviewToHireRate: null,
    interviewToHireDenominator: 0,
  },
};
