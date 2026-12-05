import { hypergeometricUrnRedCountDistribution } from './hypergeometricUrnRedCount';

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

/** Fixed 3-red/2-blue urn, two draws without replacement: E[X] by weighted PMF and the hypergeometric mean formula. */
export function hypergeometricUrnRedCountExpectedValueModel() {
  const distribution = hypergeometricUrnRedCountDistribution();
  let cumulativeContributionNumerator = 0;
  const outcomes = distribution.outcomes.map((outcome) => {
    const weightedContributionNumerator = outcome.value * outcome.favorableCount;
    cumulativeContributionNumerator += weightedContributionNumerator;

    return {
      ...outcome,
      weightedContributionNumerator,
      weightedContributionDenominator: distribution.totalOutcomeCount,
      rawContributionLabel: `${weightedContributionNumerator}/${distribution.totalOutcomeCount}`,
      contributionLabel: fractionLabel(weightedContributionNumerator, distribution.totalOutcomeCount),
      cumulativeContributionNumerator,
      cumulativeContributionLabel: fractionLabel(cumulativeContributionNumerator, distribution.totalOutcomeCount),
    };
  });
  const expectedValueNumerator = outcomes.reduce((total, outcome) => total + outcome.weightedContributionNumerator, 0);
  const expectedValueDenominator = distribution.totalOutcomeCount;
  const expectedValue = expectedValueNumerator / expectedValueDenominator;
  const directMeanNumerator = 2 * 3;
  const directMeanDenominator = 5;

  return {
    ...distribution,
    outcomes,
    expectedValueNumerator,
    expectedValueDenominator,
    expectedValue,
    expectedValueLabel: `${expectedValueNumerator}/${expectedValueDenominator} = ${fractionLabel(expectedValueNumerator, expectedValueDenominator)} = ${expectedValue}`,
    directMeanNumerator,
    directMeanDenominator,
    directMeanLabel: `nK/N = 2 × 3 / 5 = ${fractionLabel(directMeanNumerator, directMeanDenominator)}`,
    isExpectedValuePossibleOutcome: outcomes.some(({ value }) => value === expectedValue),
  };
}
