export const NEGATIVE_BINOMIAL_SECOND_HEAD_FIRST_TRIAL = 2;
export const NEGATIVE_BINOMIAL_SECOND_HEAD_LAST_DISPLAYED_TRIAL = 7;

export type NegativeBinomialSecondHeadOutcome = {
  trials: number;
  possiblePaths: number;
  samplePaths: string[];
  singlePathProbability: number;
  singlePathProbabilityLabel: string;
  probability: number;
  probabilityLabel: string;
  cumulativeProbability: number;
  cumulativeProbabilityLabel: string;
  tailProbability: number;
  tailProbabilityLabel: string;
};

export type NegativeBinomialSecondHeadDistribution = {
  outcomes: NegativeBinomialSecondHeadOutcome[];
  displayedProbability: number;
  displayedProbabilityLabel: string;
  remainingTail: {
    afterTrials: number;
    probability: number;
    probabilityLabel: string;
    eventLabel: string;
  };
  totalProbabilityLabel: string;
};

function greatestCommonDivisor(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) [left, right] = [right, left % right];
  return left || 1;
}

function fractionLabel(numerator: number, denominator: number): string {
  const divisor = greatestCommonDivisor(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

/** Probability that the second head has not appeared after m independent fair tosses. */
export function negativeBinomialSecondHeadTailAfter(completedTrials: number): number {
  if (!Number.isInteger(completedTrials) || completedTrials < 0) {
    throw new RangeError('Completed toss count must be a non-negative integer');
  }
  return (completedTrials + 1) / (2 ** completedTrials);
}

/** Fixed r=2, p=1/2 negative-binomial waiting-time model; N counts the trial of the second head. */
export function negativeBinomialSecondHeadDistribution(): NegativeBinomialSecondHeadDistribution {
  const outcomes = Array.from(
    { length: NEGATIVE_BINOMIAL_SECOND_HEAD_LAST_DISPLAYED_TRIAL - NEGATIVE_BINOMIAL_SECOND_HEAD_FIRST_TRIAL + 1 },
    (_, index) => {
      const trials = NEGATIVE_BINOMIAL_SECOND_HEAD_FIRST_TRIAL + index;
      const denominator = 2 ** trials;
      const possiblePaths = trials - 1;
      const singlePathProbability = 1 / denominator;
      const cumulativeNumerator = denominator - (trials + 1);
      const tailNumerator = trials + 1;
      const samplePaths = Array.from({ length: possiblePaths }, (_, firstHeadPosition) => (
        Array.from({ length: trials }, (_, tossIndex) => (
          tossIndex === firstHeadPosition || tossIndex === trials - 1 ? 'H' : 'T'
        )).join('')
      ));

      return {
        trials,
        possiblePaths,
        samplePaths,
        singlePathProbability,
        singlePathProbabilityLabel: fractionLabel(1, denominator),
        probability: possiblePaths * singlePathProbability,
        probabilityLabel: fractionLabel(possiblePaths, denominator),
        cumulativeProbability: cumulativeNumerator / denominator,
        cumulativeProbabilityLabel: fractionLabel(cumulativeNumerator, denominator),
        tailProbability: tailNumerator / denominator,
        tailProbabilityLabel: fractionLabel(tailNumerator, denominator),
      };
    },
  );

  const afterTrials = NEGATIVE_BINOMIAL_SECOND_HEAD_LAST_DISPLAYED_TRIAL;
  const tailDenominator = 2 ** afterTrials;
  const tailNumerator = afterTrials + 1;
  const tailProbability = tailNumerator / tailDenominator;
  const displayedProbability = 1 - tailProbability;
  const displayedProbabilityLabel = fractionLabel(tailDenominator - tailNumerator, tailDenominator);
  const remainingTailProbabilityLabel = fractionLabel(tailNumerator, tailDenominator);

  return {
    outcomes,
    displayedProbability,
    displayedProbabilityLabel: `${outcomes.map((outcome) => outcome.probabilityLabel).join(' + ')} = ${displayedProbabilityLabel}`,
    remainingTail: {
      afterTrials,
      probability: tailProbability,
      probabilityLabel: remainingTailProbabilityLabel,
      eventLabel: `前 ${afterTrials} 次中正面不超过 1 次；第二次正面在第 ${afterTrials + 1} 次或更晚`,
    },
    totalProbabilityLabel: `${displayedProbabilityLabel} + ${remainingTailProbabilityLabel} = 1`,
  };
}
