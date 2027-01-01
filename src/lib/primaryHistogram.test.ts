import { describe, expect, it } from 'vitest';
import {
  countPrimaryHistogramFrequencies,
  PRIMARY_HISTOGRAM_BIN_WIDTH,
  PRIMARY_HISTOGRAM_INTERVALS,
  PRIMARY_HISTOGRAM_OBSERVATIONS,
} from './primaryHistogram';

describe('fixed-data equal-width histogram model', () => {
  it('counts every fixed integer observation once in four adjacent equal-width intervals', () => {
    const bins = countPrimaryHistogramFrequencies(PRIMARY_HISTOGRAM_OBSERVATIONS);
    expect(bins).toEqual([
      { lowerBound: 0, upperBoundExclusive: 5, frequency: 4 },
      { lowerBound: 5, upperBoundExclusive: 10, frequency: 5 },
      { lowerBound: 10, upperBoundExclusive: 15, frequency: 6 },
      { lowerBound: 15, upperBoundExclusive: 20, frequency: 5 },
    ]);
    expect(bins?.reduce((total, bin) => total + bin.frequency, 0)).toBe(PRIMARY_HISTOGRAM_OBSERVATIONS.length);
    expect(PRIMARY_HISTOGRAM_INTERVALS.every((bin) => (
      bin.upperBoundExclusive - bin.lowerBound === PRIMARY_HISTOGRAM_BIN_WIDTH
    ))).toBe(true);
    expect(PRIMARY_HISTOGRAM_INTERVALS.slice(1).every((bin, index) => (
      bin.lowerBound === PRIMARY_HISTOGRAM_INTERVALS[index].upperBoundExclusive
    ))).toBe(true);
  });

  it('includes each lower boundary in its interval and routes the upper boundary to the next interval', () => {
    expect(countPrimaryHistogramFrequencies([0, 4, 5, 9, 10, 14, 15, 19])).toEqual([
      { lowerBound: 0, upperBoundExclusive: 5, frequency: 2 },
      { lowerBound: 5, upperBoundExclusive: 10, frequency: 2 },
      { lowerBound: 10, upperBoundExclusive: 15, frequency: 2 },
      { lowerBound: 15, upperBoundExclusive: 20, frequency: 2 },
    ]);
  });

  it.each([
    { label: 'empty data', observations: [] },
    { label: 'below the first interval', observations: [-1] },
    { label: 'exclusive final upper boundary', observations: [20] },
    { label: 'fractional value', observations: [4.5] },
    { label: 'NaN', observations: [Number.NaN] },
    { label: 'infinite value', observations: [Number.POSITIVE_INFINITY] },
  ])('rejects invalid observations ($label)', ({ observations }) => {
    expect(countPrimaryHistogramFrequencies(observations)).toBeNull();
  });
});
