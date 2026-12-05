import { threeFairCoinHeadsDistribution } from './threeFairCoinHeadsDistribution';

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

/** Fixed n=3, p=1/2 independent fair tosses: exact expected value from the PMF. */
export function threeFairCoinHeadsExpectedValueModel() {
  const distribution = threeFairCoinHeadsDistribution();
  const contributionDenominator = distribution.totalOutcomeCount;
  let cumulativeContributionNumerator = 0;

  const outcomes = distribution.outcomes.map((outcome) => {
    const contributionNumerator = outcome.value * outcome.favorableCount;
    cumulativeContributionNumerator += contributionNumerator;
    return {
      ...outcome,
      contributionNumerator,
      contributionDenominator,
      rawContributionLabel: `${contributionNumerator}/${contributionDenominator}`,
      contributionLabel: fractionLabel(contributionNumerator, contributionDenominator),
      cumulativeContributionNumerator,
      cumulativeRawContributionLabel: `${cumulativeContributionNumerator}/${contributionDenominator}`,
      cumulativeContributionLabel: fractionLabel(cumulativeContributionNumerator, contributionDenominator),
    };
  });

  const divisor = greatestCommonDivisor(cumulativeContributionNumerator, contributionDenominator);
  const expectedValueNumerator = cumulativeContributionNumerator / divisor;
  const expectedValueDenominator = contributionDenominator / divisor;
  const expectedValue = expectedValueNumerator / expectedValueDenominator;
  const expectedValueRawLabel = `${cumulativeContributionNumerator}/${contributionDenominator}`;
  const expectedValueReducedLabel = fractionLabel(expectedValueNumerator, expectedValueDenominator);

  return {
    ...distribution,
    outcomes,
    totalContributionNumerator: cumulativeContributionNumerator,
    expectedValueNumerator,
    expectedValueDenominator,
    expectedValue,
    expectedValueRawLabel,
    expectedValueReducedLabel,
    expectedValueLabel: `${expectedValueRawLabel} = ${expectedValueReducedLabel} = ${expectedValue.toFixed(1)}`,
    binomialExpectedValueLabel: '3 × 1/2 = 3/2',
    isExpectedValueSingleOutcome: outcomes.some(({ value }) => value === expectedValue),
  };
}
