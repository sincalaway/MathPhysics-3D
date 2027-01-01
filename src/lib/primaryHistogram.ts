export const PRIMARY_HISTOGRAM_MIN_BOUND = 0;
export const PRIMARY_HISTOGRAM_MAX_BOUND_EXCLUSIVE = 20;
export const PRIMARY_HISTOGRAM_BIN_WIDTH = 5;

export const PRIMARY_HISTOGRAM_OBSERVATIONS: readonly number[] = Object.freeze([
  2, 3, 4, 4, 5, 6, 7, 8, 9, 10, 10, 11, 12, 13, 14, 15, 16, 18, 19, 19,
]);

export type PrimaryHistogramBin = {
  lowerBound: number;
  upperBoundExclusive: number;
  frequency: number;
};

export const PRIMARY_HISTOGRAM_INTERVALS = Object.freeze(
  Array.from(
    { length: (PRIMARY_HISTOGRAM_MAX_BOUND_EXCLUSIVE - PRIMARY_HISTOGRAM_MIN_BOUND) / PRIMARY_HISTOGRAM_BIN_WIDTH },
    (_, index) => Object.freeze({
      lowerBound: PRIMARY_HISTOGRAM_MIN_BOUND + index * PRIMARY_HISTOGRAM_BIN_WIDTH,
      upperBoundExclusive: PRIMARY_HISTOGRAM_MIN_BOUND + (index + 1) * PRIMARY_HISTOGRAM_BIN_WIDTH,
    }),
  ),
);

/** Count fixed integer records into the four equal-width, left-closed/right-open intervals. */
export function countPrimaryHistogramFrequencies(
  observations: readonly number[],
): PrimaryHistogramBin[] | null {
  if (observations.length === 0 || observations.some((value) => (
    !Number.isInteger(value)
    || value < PRIMARY_HISTOGRAM_MIN_BOUND
    || value >= PRIMARY_HISTOGRAM_MAX_BOUND_EXCLUSIVE
  ))) return null;

  const frequencies = Array.from({ length: PRIMARY_HISTOGRAM_INTERVALS.length }, () => 0);
  for (const value of observations) {
    const binIndex = Math.floor((value - PRIMARY_HISTOGRAM_MIN_BOUND) / PRIMARY_HISTOGRAM_BIN_WIDTH);
    frequencies[binIndex] += 1;
  }

  return PRIMARY_HISTOGRAM_INTERVALS.map((interval, index) => ({
    ...interval,
    frequency: frequencies[index],
  }));
}
