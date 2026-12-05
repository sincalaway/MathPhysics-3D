export const GEOMETRIC_FIRST_HEAD_DISPLAY_LIMIT = 6;

export type GeometricFirstHeadOutcome = {
  trials: number;
  eventPath: string;
  probability: number;
  probabilityLabel: string;
  cumulativeProbability: number;
  cumulativeProbabilityLabel: string;
  tailProbability: number;
  tailProbabilityLabel: string;
};

export type GeometricFirstHeadDistribution = {
  outcomes: GeometricFirstHeadOutcome[];
  displayedProbabilityLabel: string;
  remainingTail: {
    afterTrials: number;
    probability: number;
    probabilityLabel: string;
    eventLabel: string;
  };
  totalProbabilityLabel: string;
};

/** Fixed p=1/2 geometric waiting-time model; tosses are assumed independent. */
export function geometricFirstHeadDistribution(): GeometricFirstHeadDistribution {
  const outcomes = Array.from({ length: GEOMETRIC_FIRST_HEAD_DISPLAY_LIMIT }, (_, index) => {
    const trials = index + 1;
    const denominator = 2 ** trials;
    return {
      trials,
      eventPath: `${'T'.repeat(trials - 1)}H`,
      probability: 1 / denominator,
      probabilityLabel: `1/${denominator}`,
      cumulativeProbability: (denominator - 1) / denominator,
      cumulativeProbabilityLabel: `${denominator - 1}/${denominator}`,
      tailProbability: 1 / denominator,
      tailProbabilityLabel: `1/${denominator}`,
    };
  });

  const tailDenominator = 2 ** GEOMETRIC_FIRST_HEAD_DISPLAY_LIMIT;
  return {
    outcomes,
    displayedProbabilityLabel: '1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64 = 63/64',
    remainingTail: {
      afterTrials: GEOMETRIC_FIRST_HEAD_DISPLAY_LIMIT,
      probability: 1 / tailDenominator,
      probabilityLabel: `1/${tailDenominator}`,
      eventLabel: `前 ${GEOMETRIC_FIRST_HEAD_DISPLAY_LIMIT} 次均为反面；此后继续试验`,
    },
    totalProbabilityLabel: '63/64 + 1/64 = 1',
  };
}
