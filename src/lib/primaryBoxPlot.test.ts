import { describe, expect, it } from 'vitest';
import {
  calculatePrimaryBoxPlotModel,
  PRIMARY_BOX_PLOT_MODEL,
  PRIMARY_BOX_PLOT_OBSERVATIONS,
} from './primaryBoxPlot';

describe('fixed-data primary box plot model', () => {
  it('sorts the seven records and computes the five-number summary from the medians of the two halves', () => {
    expect(PRIMARY_BOX_PLOT_MODEL).toEqual({
      sortedObservations: [2, 3, 4, 5, 7, 9, 11],
      lowerHalf: [2, 3, 4],
      upperHalf: [7, 9, 11],
      fiveNumberSummary: { minimum: 2, q1: 3, median: 5, q3: 9, maximum: 11 },
    });
  });

  it('excludes the overall median before finding Q1 and Q3, and does not mutate input', () => {
    const input = [...PRIMARY_BOX_PLOT_OBSERVATIONS];
    const model = calculatePrimaryBoxPlotModel(input);
    expect(model?.lowerHalf).not.toContain(model?.fiveNumberSummary.median);
    expect(model?.upperHalf).not.toContain(model?.fiveNumberSummary.median);
    expect(model?.fiveNumberSummary).toMatchObject({ q1: 3, median: 5, q3: 9 });
    expect(input).toEqual(PRIMARY_BOX_PLOT_OBSERVATIONS);
  });

  it.each([
    { label: 'six records', values: [1, 2, 3, 4, 5, 6] },
    { label: 'eight records', values: [1, 2, 3, 4, 5, 6, 7, 8] },
    { label: 'fractional record', values: [1, 2, 3, 4, 5, 6.5, 7] },
    { label: 'NaN record', values: [1, 2, 3, 4, 5, 6, Number.NaN] },
    { label: 'infinite record', values: [1, 2, 3, 4, 5, 6, Number.POSITIVE_INFINITY] },
  ])('rejects out-of-scope input ($label)', ({ values }) => {
    expect(calculatePrimaryBoxPlotModel(values)).toBeNull();
  });
});
