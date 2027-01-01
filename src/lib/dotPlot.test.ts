import { describe, expect, it } from 'vitest';
import { countDotPlotFrequencies, DOT_PLOT_OBSERVATIONS } from './dotPlot';

describe('fixed integer dot plot model', () => {
  it('counts every fixed observation exactly once and keeps the full 0–4 axis', () => {
    const bins = countDotPlotFrequencies(DOT_PLOT_OBSERVATIONS);
    expect(bins).toEqual([
      { value: 0, frequency: 1 },
      { value: 1, frequency: 2 },
      { value: 2, frequency: 4 },
      { value: 3, frequency: 2 },
      { value: 4, frequency: 3 },
    ]);
    expect(bins?.reduce((total, bin) => total + bin.frequency, 0)).toBe(12);
  });

  it('retains zero-frequency ticks when a value is absent', () => {
    expect(countDotPlotFrequencies([0, 2, 4])).toEqual([
      { value: 0, frequency: 1 },
      { value: 1, frequency: 0 },
      { value: 2, frequency: 1 },
      { value: 3, frequency: 0 },
      { value: 4, frequency: 1 },
    ]);
  });

  it.each([
    { label: 'empty array', observations: [] },
    { label: 'negative value', observations: [-1] },
    { label: 'value above 4', observations: [5] },
    { label: 'fractional value', observations: [1.5] },
    { label: 'NaN', observations: [Number.NaN] },
    { label: 'infinite value', observations: [Number.POSITIVE_INFINITY] },
  ])('rejects observations outside the fixed integer domain ($label)', ({ observations }) => {
    expect(countDotPlotFrequencies(observations)).toBeNull();
  });
});
