import { describe, expect, it } from 'vitest';
import {
  calculatePrimaryVarianceStandardDeviation,
  PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES,
  PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS,
} from './primaryVarianceStandardDeviation';

describe('calculatePrimaryVarianceStandardDeviation', () => {
  it('averages squared deviations with N for the complete fixed record set', () => {
    expect(PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS.narrowerSpread).toMatchObject({
      observations: [1, 1, 3, 3],
      count: 4,
      sum: 8,
      mean: 2,
      deviations: [-1, -1, 1, 1],
      squaredDeviations: [1, 1, 1, 1],
      sumSquaredDeviations: 4,
      populationVariance: 1,
      populationStandardDeviation: 1,
    });
    expect(PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS.narrowerSpread.observations)
      .toEqual(PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES.narrowerSpread);
  });

  it('distinguishes a wider fixed record set with the same mean', () => {
    expect(PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS.widerSpread).toMatchObject({
      observations: [0, 0, 4, 4],
      count: 4,
      sum: 8,
      mean: 2,
      deviations: [-2, -2, 2, 2],
      squaredDeviations: [4, 4, 4, 4],
      sumSquaredDeviations: 16,
      populationVariance: 4,
      populationStandardDeviation: 2,
    });
  });

  it('returns zero variance and standard deviation when all records are equal', () => {
    expect(PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS.noSpread).toMatchObject({
      mean: 2,
      squaredDeviations: [0, 0, 0, 0],
      populationVariance: 0,
      populationStandardDeviation: 0,
    });
  });

  it('supports negative integers and a non-integer mean', () => {
    expect(calculatePrimaryVarianceStandardDeviation([-3, -1, 1, 3])).toMatchObject({
      mean: 0,
      deviations: [-3, -1, 1, 3],
      squaredDeviations: [9, 1, 1, 9],
      populationVariance: 5,
    });
    const halfMean = calculatePrimaryVarianceStandardDeviation([1, 2]);
    expect(halfMean).toMatchObject({
      mean: 1.5,
      deviations: [-0.5, 0.5],
      squaredDeviations: [0.25, 0.25],
      sumSquaredDeviations: 0.5,
      populationVariance: 0.25,
      populationStandardDeviation: 0.5,
    });
  });

  it('rejects empty, non-integer, non-finite, unsafe, or unsafe-sum records', () => {
    expect(calculatePrimaryVarianceStandardDeviation([])).toBeNull();
    expect(calculatePrimaryVarianceStandardDeviation([1, 2.5])).toBeNull();
    expect(calculatePrimaryVarianceStandardDeviation([1, Number.NaN])).toBeNull();
    expect(calculatePrimaryVarianceStandardDeviation([1, Number.POSITIVE_INFINITY])).toBeNull();
    expect(calculatePrimaryVarianceStandardDeviation([Number.MAX_SAFE_INTEGER + 1])).toBeNull();
    expect(calculatePrimaryVarianceStandardDeviation([Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER])).toBeNull();
  });
});
