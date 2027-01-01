export const DOT_PLOT_MIN_VALUE = 0;
export const DOT_PLOT_MAX_VALUE = 4;
export const DOT_PLOT_OBSERVATIONS: readonly number[] = Object.freeze([
  0, 1, 1, 2, 2, 2, 2, 3, 3, 4, 4, 4,
]);

export type DotPlotBin = { value: number; frequency: number };

/** Return one frequency bin for every integer tick 0–4, including absent values. */
export function countDotPlotFrequencies(observations: readonly number[]): DotPlotBin[] | null {
  if (observations.length === 0 || observations.some((value) => (
    !Number.isInteger(value) || value < DOT_PLOT_MIN_VALUE || value > DOT_PLOT_MAX_VALUE
  ))) return null;

  const frequencies = Array.from({ length: DOT_PLOT_MAX_VALUE - DOT_PLOT_MIN_VALUE + 1 }, () => 0);
  for (const value of observations) frequencies[value - DOT_PLOT_MIN_VALUE] += 1;

  return frequencies.map((frequency, index) => ({
    value: DOT_PLOT_MIN_VALUE + index,
    frequency,
  }));
}
