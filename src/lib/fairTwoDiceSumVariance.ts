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

export function fairTwoSixSidedDiceSumVarianceModel() {
  const distribution = fairTwoSixSidedDiceSumDistribution();
  const expectedValue = 7;
  let cumulativeContributionNumerator = 0;
  const outcomes = distribution.outcomes.map((outcome) => {
    const deviation = outcome.sum - expectedValue;
    const squaredDeviation = deviation ** 2;
    const weightedContributionNumerator = squaredDeviation * outcome.favorableOutcomeCount;
    cumulativeContributionNumerator += weightedContributionNumerator;

    return {
      ...outcome,
      deviation,
      squaredDeviation,
      weightedContributionNumerator,
      weightedContributionDenominator: distribution.totalOrderedOutcomeCount,
      rawContributionLabel: `${weightedContributionNumerator}/${distribution.totalOrderedOutcomeCount}`,
      contributionLabel: fractionLabel(weightedContributionNumerator, distribution.totalOrderedOutcomeCount),
      cumulativeContributionNumerator,
      cumulativeContributionLabel: fractionLabel(cumulativeContributionNumerator, distribution.totalOrderedOutcomeCount),
    };
  });

  const varianceNumerator = outcomes.reduce((total, outcome) => total + outcome.weightedContributionNumerator, 0);
  const varianceDenominator = distribution.totalOrderedOutcomeCount;
  const varianceDivisor = greatestCommonDivisor(varianceNumerator, varianceDenominator);
  const reducedVarianceNumerator = varianceNumerator / varianceDivisor;
  const reducedVarianceDenominator = varianceDenominator / varianceDivisor;
  const variance = reducedVarianceNumerator / reducedVarianceDenominator;

  return {
    orderedPairs: distribution.orderedPairs,
    outcomes,
    totalOutcomeCount: outcomes.length,
    totalOrderedOutcomeCount: distribution.totalOrderedOutcomeCount,
    totalProbabilityLabel: distribution.totalProbabilityLabel,
    expectedValue,
    varianceNumerator,
    varianceDenominator,
    reducedVarianceNumerator,
    reducedVarianceDenominator,
    variance,
    varianceLabel: `${varianceNumerator}/${varianceDenominator} = ${fractionLabel(varianceNumerator, varianceDenominator)}`,
    standardDeviation: Math.sqrt(variance),
    standardDeviationLabel: `√(${fractionLabel(varianceNumerator, varianceDenominator)})`,
  };
}
