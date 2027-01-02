export type PrimaryVarianceStandardDeviationModel = {
  observations: readonly number[];
  count: number;
  sum: number;
  mean: number;
  deviations: number[];
  squaredDeviations: number[];
  sumSquaredDeviations: number;
  populationVariance: number;
  populationStandardDeviation: number;
};

export const PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES = {
  narrowerSpread: [1, 1, 3, 3],
  widerSpread: [0, 0, 4, 4],
  noSpread: [2, 2, 2, 2],
} as const;

export function calculatePrimaryVarianceStandardDeviation(
  observations: readonly number[],
): PrimaryVarianceStandardDeviationModel | null {
  if (observations.length === 0 || !observations.every(Number.isSafeInteger)) return null;

  const count = observations.length;
  const sum = observations.reduce((total, value) => total + value, 0);
  if (!Number.isSafeInteger(sum)) return null;

  const mean = sum / count;
  const deviations = observations.map((value) => value - mean);
  const squaredDeviations = deviations.map((deviation) => deviation * deviation);
  const sumSquaredDeviations = squaredDeviations.reduce((total, value) => total + value, 0);
  const populationVariance = sumSquaredDeviations / count;
  const populationStandardDeviation = Math.sqrt(populationVariance);

  if (![mean, ...deviations, ...squaredDeviations, sumSquaredDeviations, populationVariance, populationStandardDeviation]
    .every(Number.isFinite)) return null;

  return {
    observations: [...observations],
    count,
    sum,
    mean,
    deviations,
    squaredDeviations,
    sumSquaredDeviations,
    populationVariance,
    populationStandardDeviation,
  };
}

export const PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS = {
  narrowerSpread: calculatePrimaryVarianceStandardDeviation(PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES.narrowerSpread)!,
  widerSpread: calculatePrimaryVarianceStandardDeviation(PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES.widerSpread)!,
  noSpread: calculatePrimaryVarianceStandardDeviation(PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES.noSpread)!,
} as const;
