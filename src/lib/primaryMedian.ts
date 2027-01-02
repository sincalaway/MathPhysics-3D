export type PrimaryMedianModel = {
  observations: readonly number[];
  sortedObservations: readonly number[];
  middleIndices: readonly number[];
  middleValues: readonly number[];
  median: number;
  countKind: 'odd' | 'even';
};

export function calculatePrimaryMedian(
  observations: readonly number[],
): PrimaryMedianModel | null {
  if (!Array.isArray(observations) || observations.length === 0
    || observations.some((value) => !Number.isSafeInteger(value))) return null;

  const sortedObservations = [...observations].sort((left, right) => left - right);
  const rightMiddleIndex = Math.floor(sortedObservations.length / 2);
  const isOdd = sortedObservations.length % 2 === 1;
  const middleIndices = isOdd
    ? [rightMiddleIndex]
    : [rightMiddleIndex - 1, rightMiddleIndex];
  const middleValues = middleIndices.map((index) => sortedObservations[index]);
  const median = isOdd
    ? middleValues[0]
    : middleValues[0] / 2 + middleValues[1] / 2;

  return {
    observations: [...observations],
    sortedObservations,
    middleIndices,
    middleValues,
    median,
    countKind: isOdd ? 'odd' : 'even',
  };
}

export const PRIMARY_MEDIAN_CASES = Object.freeze({
  odd: Object.freeze([12, 5, 8, 7, 5, 9, 14]),
  even: Object.freeze([10, 2, 7, 4, 12, 6]),
});

export const PRIMARY_MEDIAN_MODELS = Object.freeze({
  odd: calculatePrimaryMedian(PRIMARY_MEDIAN_CASES.odd)!,
  even: calculatePrimaryMedian(PRIMARY_MEDIAN_CASES.even)!,
});
