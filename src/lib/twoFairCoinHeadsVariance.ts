import { twoFairCoinHeadsDistribution } from './twoFairCoinHeadsDistribution';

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

function signedFractionLabel(numerator: number, denominator: number): string {
  return numerator < 0 ? `−${fractionLabel(-numerator, denominator)}` : fractionLabel(numerator, denominator);
}

/** Fixed n=2, p=1/2 independent fair tosses: variance and standard deviation from the exact PMF. */
export function twoFairCoinHeadsVarianceModel() {
  const distribution = twoFairCoinHeadsDistribution();
  const meanNumeratorRaw = distribution.outcomes.reduce((sum, outcome) => sum + outcome.value * outcome.favorableCount, 0);
  const meanDivisor = greatestCommonDivisor(meanNumeratorRaw, distribution.totalOutcomeCount);
  const meanNumerator = meanNumeratorRaw / meanDivisor;
  const meanDenominator = distribution.totalOutcomeCount / meanDivisor;
  const varianceContributionDenominator = meanDenominator ** 2 * distribution.totalOutcomeCount;
  let cumulativeVarianceContributionNumerator = 0;

  const outcomes = distribution.outcomes.map((outcome) => {
    const deviationNumerator = outcome.value * meanDenominator - meanNumerator;
    const squaredDeviationNumerator = deviationNumerator ** 2;
    const varianceContributionNumerator = squaredDeviationNumerator * outcome.favorableCount;
    cumulativeVarianceContributionNumerator += varianceContributionNumerator;
    return {
      ...outcome,
      deviationLabel: `${outcome.value} − ${fractionLabel(meanNumerator, meanDenominator)} = ${signedFractionLabel(deviationNumerator, meanDenominator)}`,
      squaredDeviationNumerator,
      squaredDeviationDenominator: meanDenominator ** 2,
      squaredDeviationLabel: fractionLabel(squaredDeviationNumerator, meanDenominator ** 2),
      varianceContributionNumerator,
      varianceContributionDenominator,
      rawVarianceContributionLabel: `${varianceContributionNumerator}/${varianceContributionDenominator}`,
      varianceContributionLabel: fractionLabel(varianceContributionNumerator, varianceContributionDenominator),
      cumulativeVarianceContributionNumerator,
      cumulativeVarianceContributionLabel: fractionLabel(cumulativeVarianceContributionNumerator, varianceContributionDenominator),
    };
  });

  const varianceDivisor = greatestCommonDivisor(cumulativeVarianceContributionNumerator, varianceContributionDenominator);
  const varianceNumerator = cumulativeVarianceContributionNumerator / varianceDivisor;
  const varianceDenominator = varianceContributionDenominator / varianceDivisor;
  const variance = varianceNumerator / varianceDenominator;
  const standardDeviation = Math.sqrt(variance);

  return {
    ...distribution,
    outcomes,
    mean: meanNumerator / meanDenominator,
    meanNumerator,
    meanDenominator,
    meanLabel: fractionLabel(meanNumerator, meanDenominator),
    varianceContributionDenominator,
    totalVarianceContributionNumerator: cumulativeVarianceContributionNumerator,
    totalVarianceContributionRawLabel: `${cumulativeVarianceContributionNumerator}/${varianceContributionDenominator}`,
    varianceNumerator,
    varianceDenominator,
    variance,
    varianceLabel: `${cumulativeVarianceContributionNumerator}/${varianceContributionDenominator} = ${varianceNumerator}/${varianceDenominator} = ${variance}`,
    binomialVarianceLabel: '2 × 1/2 × 1/2 = 1/2',
    standardDeviation,
    standardDeviationLabel: `√(${varianceNumerator}/${varianceDenominator}) = √2/2 ≈ ${standardDeviation.toFixed(4)}`,
    isStandardDeviationPossibleOutcome: outcomes.some(({ value }) => value === standardDeviation),
  };
}
