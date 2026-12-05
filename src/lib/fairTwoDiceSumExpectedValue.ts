import { fairTwoSixSidedDiceSumDistribution } from './fairTwoDiceSumDistribution';

function greatestCommonDivisor(first: number, second: number): number {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
}

function fractionLabel(numerator: number, denominator: number): string {
  if (numerator === 0) return '0';
  const divisor = greatestCommonDivisor(numerator, denominator);
  const reducedNumerator = numerator / divisor;
  const reducedDenominator = denominator / divisor;
  return reducedDenominator === 1 ? String(reducedNumerator) : `${reducedNumerator}/${reducedDenominator}`;
}

export function fairTwoSixSidedDiceSumExpectedValueModel() {
  const distribution = fairTwoSixSidedDiceSumDistribution();
  let cumulativeContributionNumerator = 0;
  const outcomes = distribution.outcomes.map((outcome) => {
    const weightedContributionNumerator = outcome.sum * outcome.favorableOutcomeCount;
    cumulativeContributionNumerator += weightedContributionNumerator;

    return {
      ...outcome,
      weightedContributionNumerator,
      weightedContributionDenominator: distribution.totalOrderedOutcomeCount,
      rawContributionLabel: `${weightedContributionNumerator}/${distribution.totalOrderedOutcomeCount}`,
      contributionLabel: fractionLabel(weightedContributionNumerator, distribution.totalOrderedOutcomeCount),
      cumulativeContributionNumerator,
      cumulativeContributionLabel: fractionLabel(cumulativeContributionNumerator, distribution.totalOrderedOutcomeCount),
    };
  });
  const expectedValueNumerator = outcomes.reduce((total, outcome) => total + outcome.weightedContributionNumerator, 0);
  const expectedValueDenominator = distribution.totalOrderedOutcomeCount;
  const expectedValue = expectedValueNumerator / expectedValueDenominator;

  return {
    orderedPairs: distribution.orderedPairs,
    outcomes,
    totalOutcomeCount: outcomes.length,
    totalOrderedOutcomeCount: distribution.totalOrderedOutcomeCount,
    totalProbabilityLabel: distribution.totalProbabilityLabel,
    expectedValueNumerator,
    expectedValueDenominator,
    expectedValue,
    expectedValueLabel: `${expectedValueNumerator}/${expectedValueDenominator} = ${expectedValue}`,
    isExpectedValueSingleOutcome: outcomes.some(({ sum }) => sum === expectedValue),
  };
}
