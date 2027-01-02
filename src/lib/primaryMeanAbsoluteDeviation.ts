export type PrimaryMeanAbsoluteDeviationModel = {
  observations: readonly number[];
  count: number;
  sum: number;
  mean: number;
  deviations: readonly number[];
  sumAbsoluteDeviations: number;
  meanAbsoluteDeviation: number;
};

/**
 * Calculate the mean absolute deviation about the arithmetic mean.
 * Integer-scaled BigInt differences keep each distance exact before the final
 * display values are converted to JavaScript numbers.
 */
export function calculatePrimaryMeanAbsoluteDeviation(
  observations: readonly number[],
): PrimaryMeanAbsoluteDeviationModel | null {
  if (!Array.isArray(observations) || observations.length < 2
    || observations.some((value) => !Number.isSafeInteger(value))) return null;

  const count = observations.length;
  const sum = observations.reduce((total, value) => total + value, 0);
  if (!Number.isSafeInteger(sum)) return null;

  const countBigInt = BigInt(count);
  const sumBigInt = BigInt(sum);
  const deviationNumerators = observations.map((value) => {
    const difference = BigInt(value) * countBigInt - sumBigInt;
    return difference < 0n ? -difference : difference;
  });
  const sumDeviationNumerator = deviationNumerators.reduce((total, value) => total + value, 0n);
  const mean = sum / count;
  const deviations = deviationNumerators.map((value) => Number(value) / count);
  const sumAbsoluteDeviations = Number(sumDeviationNumerator) / count;
  const meanAbsoluteDeviation = Number(sumDeviationNumerator) / (count * count);
  if (![mean, sumAbsoluteDeviations, meanAbsoluteDeviation, ...deviations].every(Number.isFinite)) return null;

  return {
    observations: [...observations],
    count,
    sum,
    mean,
    deviations,
    sumAbsoluteDeviations,
    meanAbsoluteDeviation,
  };
}

export const PRIMARY_MAD_CASES = Object.freeze({
  evenAroundMean: Object.freeze([2, 4, 4, 6]),
  symmetricSpread: Object.freeze([1, 3, 5, 7]),
});

export const PRIMARY_MAD_MODELS = Object.freeze({
  evenAroundMean: calculatePrimaryMeanAbsoluteDeviation(PRIMARY_MAD_CASES.evenAroundMean)!,
  symmetricSpread: calculatePrimaryMeanAbsoluteDeviation(PRIMARY_MAD_CASES.symmetricSpread)!,
});
