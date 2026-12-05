import { threeFairCoinHeadsDistribution } from './threeFairCoinHeadsDistribution';

export type ThreeFairCoinHeadsCdfSegment = {
  lowerBound: number | null;
  upperBound: number | null;
  intervalLabel: string;
  cumulativeOutcomeCount: number;
  probability: number;
  probabilityLabel: string;
};

export type ThreeFairCoinHeadsCdfValue = ThreeFairCoinHeadsCdfSegment & {
  threshold: number;
};

const CDF_SEGMENTS: ThreeFairCoinHeadsCdfSegment[] = [
  { lowerBound: null, upperBound: 0, intervalLabel: 'x<0', cumulativeOutcomeCount: 0, probability: 0, probabilityLabel: '0' },
  { lowerBound: 0, upperBound: 1, intervalLabel: '0≤x<1', cumulativeOutcomeCount: 1, probability: 1 / 8, probabilityLabel: '1/8' },
  { lowerBound: 1, upperBound: 2, intervalLabel: '1≤x<2', cumulativeOutcomeCount: 4, probability: 1 / 2, probabilityLabel: '1/2' },
  { lowerBound: 2, upperBound: 3, intervalLabel: '2≤x<3', cumulativeOutcomeCount: 7, probability: 7 / 8, probabilityLabel: '7/8' },
  { lowerBound: 3, upperBound: null, intervalLabel: 'x≥3', cumulativeOutcomeCount: 8, probability: 1, probabilityLabel: '1' },
];

export type ThreeFairCoinHeadsCdfModel = {
  sampleSpace: Array<{ id: string; heads: 0 | 1 | 2 | 3 }>;
  outcomes: Array<{
    value: 0 | 1 | 2 | 3;
    favorableCount: number;
    favorableSequences: string[];
    probabilityLabel: string;
    cumulativeOutcomeCount: number;
    cumulativeProbabilityLabel: string;
  }>;
  segments: ThreeFairCoinHeadsCdfSegment[];
  states: Array<{ queryX: number; label: string; cumulativeOutcomeCount: number; probabilityLabel: string }>;
  totalOutcomeCount: number;
  totalProbabilityLabel: string;
};

/** Fixed three independent fair tosses; the step CDF is derived from the existing exact PMF. */
export function threeFairCoinHeadsCumulativeAt(threshold: number): ThreeFairCoinHeadsCdfValue {
  if (Number.isNaN(threshold)) throw new RangeError('CDF 阈值必须是实数，不能是 NaN。');
  const segment = CDF_SEGMENTS.find(({ lowerBound, upperBound }) => (
    (lowerBound === null || threshold >= lowerBound)
    && (upperBound === null || threshold < upperBound)
  ));
  if (!segment) throw new RangeError('CDF 阈值超出可计算范围。');
  return { ...segment, threshold };
}

export function threeFairCoinHeadsCumulativeModel(): ThreeFairCoinHeadsCdfModel {
  const distribution = threeFairCoinHeadsDistribution();
  const outcomes = distribution.outcomes.map((outcome) => {
    const cumulative = threeFairCoinHeadsCumulativeAt(outcome.value);
    return {
      value: outcome.value,
      favorableCount: outcome.favorableCount,
      favorableSequences: distribution.sampleSpace.filter((sample) => sample.heads === outcome.value).map((sample) => sample.id),
      probabilityLabel: outcome.probabilityLabel,
      cumulativeOutcomeCount: cumulative.cumulativeOutcomeCount,
      cumulativeProbabilityLabel: cumulative.probabilityLabel,
    };
  });
  const states = [-1, 0, 1, 2, 3].map((queryX) => {
    const value = threeFairCoinHeadsCumulativeAt(queryX);
    return { queryX, label: queryX < 0 ? 'x<0' : `x=${queryX}`, cumulativeOutcomeCount: value.cumulativeOutcomeCount, probabilityLabel: value.probabilityLabel };
  });
  return {
    sampleSpace: distribution.sampleSpace,
    outcomes,
    segments: CDF_SEGMENTS.map((segment) => ({ ...segment })),
    states,
    totalOutcomeCount: distribution.totalOutcomeCount,
    totalProbabilityLabel: distribution.totalProbabilityLabel,
  };
}
