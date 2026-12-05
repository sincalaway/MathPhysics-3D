import { hypergeometricUrnRedCountDistribution } from './hypergeometricUrnRedCount';
import { hypergeometricUrnRedCountExpectedValueModel } from './hypergeometricUrnRedCountExpectedValue';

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

function exactSquareRoot(value: number): number | null {
  const root = Math.round(Math.sqrt(value));
  return root * root === value ? root : null;
}

/** Fixed 3-red/2-blue urn, two draws without replacement: variance and standard deviation from its exact PMF. */
export function hypergeometricUrnRedCountVarianceModel() {
  const distribution = hypergeometricUrnRedCountDistribution();
  const expectedValueModel = hypergeometricUrnRedCountExpectedValueModel();
  const expectedValueDivisor = greatestCommonDivisor(expectedValueModel.expectedValueNumerator, expectedValueModel.expectedValueDenominator);
  const meanNumerator = expectedValueModel.expectedValueNumerator / expectedValueDivisor;
  const meanDenominator = expectedValueModel.expectedValueDenominator / expectedValueDivisor;
  const varianceContributionDenominator = meanDenominator ** 2 * distribution.totalOutcomeCount;
  let cumulativeVarianceContributionNumerator = 0;

  const outcomes = distribution.outcomes.map((outcome) => {
    const deviationNumerator = outcome.value * meanDenominator - meanNumerator;
    const squaredDeviationNumerator = deviationNumerator ** 2;
    const varianceContributionNumerator = squaredDeviationNumerator * outcome.favorableCount;
    cumulativeVarianceContributionNumerator += varianceContributionNumerator;
    return {
      ...outcome,
      deviationLabel: `${outcome.value} − ${meanNumerator}/${meanDenominator} = ${signedFractionLabel(deviationNumerator, meanDenominator)}`,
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

  const varianceNumeratorDivisor = greatestCommonDivisor(cumulativeVarianceContributionNumerator, varianceContributionDenominator);
  const varianceNumerator = cumulativeVarianceContributionNumerator / varianceNumeratorDivisor;
  const varianceDenominator = varianceContributionDenominator / varianceNumeratorDivisor;
  const variance = varianceNumerator / varianceDenominator;
  const standardDeviation = Math.sqrt(variance);
  const standardDeviationNumerator = exactSquareRoot(varianceNumerator);
  const standardDeviationDenominator = exactSquareRoot(varianceDenominator);
  const standardDeviationFraction = standardDeviationNumerator !== null && standardDeviationDenominator !== null
    ? fractionLabel(standardDeviationNumerator, standardDeviationDenominator)
    : String(standardDeviation);

  return {
    ...distribution,
    outcomes,
    expectedValue: meanNumerator / meanDenominator,
    expectedValueNumerator: meanNumerator,
    expectedValueDenominator: meanDenominator,
    expectedValueLabel: `${meanNumerator}/${meanDenominator}`,
    meanNumerator,
    meanDenominator,
    varianceContributionDenominator,
    totalVarianceContributionNumerator: cumulativeVarianceContributionNumerator,
    totalVarianceContributionRawLabel: `${cumulativeVarianceContributionNumerator}/${varianceContributionDenominator}`,
    varianceNumerator,
    varianceDenominator,
    variance,
    varianceLabel: `${cumulativeVarianceContributionNumerator}/${varianceContributionDenominator} = ${varianceNumerator}/${varianceDenominator} = ${variance}`,
    standardDeviation,
    standardDeviationFraction,
    standardDeviationLabel: `√(${varianceNumerator}/${varianceDenominator}) = ${standardDeviationFraction} = ${standardDeviation}`,
    isStandardDeviationPossibleOutcome: outcomes.some(({ value }) => value === standardDeviation),
  };
}
