import { fairTwoSixSidedDiceSumDistribution } from './fairTwoDiceSumDistribution';

function greatestCommonDivisor(first: number, second: number): number {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
}

function cumulativePoint(threshold: number, cumulativeOrderedOutcomeCount: number, totalOrderedOutcomeCount: number) {
  const divisor = cumulativeOrderedOutcomeCount === 0
    ? totalOrderedOutcomeCount
    : greatestCommonDivisor(cumulativeOrderedOutcomeCount, totalOrderedOutcomeCount);
  const probabilityNumerator = cumulativeOrderedOutcomeCount / divisor;
  const probabilityDenominator = totalOrderedOutcomeCount / divisor;
  const probabilityLabel = cumulativeOrderedOutcomeCount === 0
    ? '0'
    : cumulativeOrderedOutcomeCount === totalOrderedOutcomeCount
      ? '1'
      : `${probabilityNumerator}/${probabilityDenominator}`;

  return {
    threshold,
    cumulativeOrderedOutcomeCount,
    totalOrderedOutcomeCount,
    rawProbabilityLabel: `${cumulativeOrderedOutcomeCount}/${totalOrderedOutcomeCount}`,
    probabilityNumerator,
    probabilityDenominator,
    probabilityLabel,
    probability: cumulativeOrderedOutcomeCount / totalOrderedOutcomeCount,
  };
}

export function fairTwoSixSidedDiceSumCumulativeDistribution() {
  const distribution = fairTwoSixSidedDiceSumDistribution();
  let cumulativeOrderedOutcomeCount = 0;
  const outcomes = distribution.outcomes.map((outcome) => {
    cumulativeOrderedOutcomeCount += outcome.favorableOutcomeCount;
    return {
      sum: outcome.sum,
      favorableOutcomeCount: outcome.favorableOutcomeCount,
      ...cumulativePoint(outcome.sum, cumulativeOrderedOutcomeCount, distribution.totalOrderedOutcomeCount),
    };
  });
  const thresholds = [
    cumulativePoint(1, 0, distribution.totalOrderedOutcomeCount),
    ...outcomes.map((outcome) => cumulativePoint(outcome.sum, outcome.cumulativeOrderedOutcomeCount, distribution.totalOrderedOutcomeCount)),
    cumulativePoint(13, distribution.totalOrderedOutcomeCount, distribution.totalOrderedOutcomeCount),
  ];

  return {
    orderedPairs: distribution.orderedPairs,
    outcomes,
    thresholds,
    totalOrderedOutcomeCount: distribution.totalOrderedOutcomeCount,
    totalCumulativeOutcomeCount: cumulativeOrderedOutcomeCount,
    totalProbability: cumulativeOrderedOutcomeCount / distribution.totalOrderedOutcomeCount,
    totalProbabilityLabel: `${cumulativeOrderedOutcomeCount}/${distribution.totalOrderedOutcomeCount} = ${cumulativeOrderedOutcomeCount / distribution.totalOrderedOutcomeCount}`,
  };
}

export function fairTwoSixSidedDiceSumCumulativeAt(threshold: number) {
  if (Number.isNaN(threshold)) throw new RangeError('Cumulative-distribution threshold must not be NaN');
  const distribution = fairTwoSixSidedDiceSumDistribution();
  const cumulativeOrderedOutcomeCount = distribution.orderedPairs.filter((pair) => pair.sum <= threshold).length;
  return cumulativePoint(threshold, cumulativeOrderedOutcomeCount, distribution.totalOrderedOutcomeCount);
}
