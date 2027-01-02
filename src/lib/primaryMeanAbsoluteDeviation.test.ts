import { describe, expect, it } from 'vitest';
import {
  calculatePrimaryMeanAbsoluteDeviation,
  PRIMARY_MAD_CASES,
  PRIMARY_MAD_MODELS,
} from './primaryMeanAbsoluteDeviation';

describe('calculatePrimaryMeanAbsoluteDeviation', () => {
  it('uses the arithmetic mean as the center and averages absolute distances', () => {
    expect(PRIMARY_MAD_MODELS.evenAroundMean).toMatchObject({
      observations: [2, 4, 4, 6],
      count: 4,
      sum: 16,
      mean: 4,
      deviations: [2, 0, 0, 2],
      sumAbsoluteDeviations: 4,
      meanAbsoluteDeviation: 1,
    });
    expect(PRIMARY_MAD_MODELS.evenAroundMean.observations).toEqual(PRIMARY_MAD_CASES.evenAroundMean);
  });

  it('keeps repeated values and calculates a second fixed record', () => {
    expect(PRIMARY_MAD_MODELS.symmetricSpread).toMatchObject({
      observations: [1, 3, 5, 7],
      count: 4,
      sum: 16,
      mean: 4,
      deviations: [3, 1, 1, 3],
      sumAbsoluteDeviations: 8,
      meanAbsoluteDeviation: 2,
    });
  });

  it('supports a non-integer arithmetic mean without changing the center definition', () => {
    expect(calculatePrimaryMeanAbsoluteDeviation([1, 2])).toMatchObject({
      mean: 1.5,
      deviations: [0.5, 0.5],
      sumAbsoluteDeviations: 1,
      meanAbsoluteDeviation: 0.5,
    });
  });

  it('accepts negative integer observations and preserves their distances', () => {
    expect(calculatePrimaryMeanAbsoluteDeviation([-3, -1, 1, 3])).toMatchObject({
      mean: 0,
      deviations: [3, 1, 1, 3],
      meanAbsoluteDeviation: 2,
    });
  });

  it('returns zero when every record equals the arithmetic mean', () => {
    expect(calculatePrimaryMeanAbsoluteDeviation([5, 5, 5])?.meanAbsoluteDeviation).toBe(0);
  });

  it('rejects empty, single-item, non-integer, non-finite, unsafe, or unsafe-sum records', () => {
    expect(calculatePrimaryMeanAbsoluteDeviation([])).toBeNull();
    expect(calculatePrimaryMeanAbsoluteDeviation([4])).toBeNull();
    expect(calculatePrimaryMeanAbsoluteDeviation([1, 2.5])).toBeNull();
    expect(calculatePrimaryMeanAbsoluteDeviation([1, Number.NaN])).toBeNull();
    expect(calculatePrimaryMeanAbsoluteDeviation([1, Number.POSITIVE_INFINITY])).toBeNull();
    expect(calculatePrimaryMeanAbsoluteDeviation([1, Number.MAX_SAFE_INTEGER + 1])).toBeNull();
    expect(calculatePrimaryMeanAbsoluteDeviation([Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER])).toBeNull();
  });
});
