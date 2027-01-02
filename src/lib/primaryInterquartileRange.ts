import { calculatePrimaryMedian } from './primaryMedian';

export type PrimaryInterquartileRangeModel = {
  observations: readonly number[];
  sortedObservations: readonly number[];
  lowerHalf: readonly number[];
  upperHalf: readonly number[];
  excludedMedian: number | null;
  q1: number;
  q3: number;
  interquartileRange: number;
  countKind: 'odd' | 'even';
};

/**
 * Calculate quartiles as medians of the lower and upper halves.
 * For an odd record count, the overall median is excluded from both halves.
 */
export function calculatePrimaryInterquartileRange(
  observations: readonly number[],
): PrimaryInterquartileRangeModel | null {
  if (!Array.isArray(observations) || observations.length < 4
    || observations.some((value) => !Number.isSafeInteger(value))) return null;

  const sortedObservations = [...observations].sort((left, right) => left - right);
  const isOdd = sortedObservations.length % 2 === 1;
  const midpoint = Math.floor(sortedObservations.length / 2);
  const lowerHalf = sortedObservations.slice(0, midpoint);
  const upperHalf = isOdd ? sortedObservations.slice(midpoint + 1) : sortedObservations.slice(midpoint);
  const excludedMedian = isOdd ? sortedObservations[midpoint] : null;
  const lowerMedian = calculatePrimaryMedian(lowerHalf);
  const upperMedian = calculatePrimaryMedian(upperHalf);
  if (!lowerMedian || !upperMedian) return null;

  const interquartileRange = upperMedian.median - lowerMedian.median;
  // Integer observations yield quartiles on half-unit steps. Reject a result
  // that cannot be represented exactly with JavaScript's safe integer precision.
  if (interquartileRange < 0 || !Number.isSafeInteger(interquartileRange * 2)) return null;

  return {
    observations: [...observations],
    sortedObservations,
    lowerHalf,
    upperHalf,
    excludedMedian,
    q1: lowerMedian.median,
    q3: upperMedian.median,
    interquartileRange,
    countKind: isOdd ? 'odd' : 'even',
  };
}

export const PRIMARY_IQR_CASES = Object.freeze({
  odd: Object.freeze([14, 3, 9, 5, 12, 6, 18]),
  even: Object.freeze([10, 4, 12, 2, 9, 6, 14, 7]),
});

export const PRIMARY_IQR_MODELS = Object.freeze({
  odd: calculatePrimaryInterquartileRange(PRIMARY_IQR_CASES.odd)!,
  even: calculatePrimaryInterquartileRange(PRIMARY_IQR_CASES.even)!,
});
