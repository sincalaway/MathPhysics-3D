export const PRIMARY_BOX_PLOT_OBSERVATIONS: readonly number[] = Object.freeze([
  7, 2, 11, 4, 9, 3, 5,
]);

export type PrimaryBoxPlotFiveNumberSummary = {
  minimum: number;
  q1: number;
  median: number;
  q3: number;
  maximum: number;
};

export type PrimaryBoxPlotModel = {
  sortedObservations: readonly number[];
  lowerHalf: readonly number[];
  upperHalf: readonly number[];
  fiveNumberSummary: PrimaryBoxPlotFiveNumberSummary;
};

/** Summarize exactly seven integer records using medians of halves that exclude the overall median. */
export function calculatePrimaryBoxPlotModel(
  observations: readonly number[],
): PrimaryBoxPlotModel | null {
  if (observations.length !== 7 || observations.some((value) => !Number.isInteger(value))) return null;

  const sortedObservations = [...observations].sort((left, right) => left - right);
  const medianIndex = Math.floor(sortedObservations.length / 2);
  const median = sortedObservations[medianIndex];
  const lowerHalf = sortedObservations.slice(0, medianIndex);
  const upperHalf = sortedObservations.slice(medianIndex + 1);

  return {
    sortedObservations,
    lowerHalf,
    upperHalf,
    fiveNumberSummary: {
      minimum: sortedObservations[0],
      q1: lowerHalf[Math.floor(lowerHalf.length / 2)],
      median,
      q3: upperHalf[Math.floor(upperHalf.length / 2)],
      maximum: sortedObservations[sortedObservations.length - 1],
    },
  };
}

export const PRIMARY_BOX_PLOT_MODEL = calculatePrimaryBoxPlotModel(PRIMARY_BOX_PLOT_OBSERVATIONS)!;
