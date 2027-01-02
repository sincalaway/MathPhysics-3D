import { describe, expect, it } from 'vitest';
import {
  calculatePrimaryInterquartileRange,
  PRIMARY_IQR_CASES,
  PRIMARY_IQR_MODELS,
} from './primaryInterquartileRange';

describe('calculatePrimaryInterquartileRange', () => {
  it('sorts an odd record count, excludes its overall median, and subtracts Q1 from Q3', () => {
    expect(PRIMARY_IQR_MODELS.odd).toMatchObject({
      sortedObservations: [3, 5, 6, 9, 12, 14, 18],
      lowerHalf: [3, 5, 6],
      upperHalf: [12, 14, 18],
      excludedMedian: 9,
      q1: 5,
      q3: 14,
      interquartileRange: 9,
      countKind: 'odd',
    });
    expect(PRIMARY_IQR_MODELS.odd.observations).toEqual(PRIMARY_IQR_CASES.odd);
  });

  it('splits an even record count into equal halves and averages the two central values of each half', () => {
    expect(PRIMARY_IQR_MODELS.even).toMatchObject({
      sortedObservations: [2, 4, 6, 7, 9, 10, 12, 14],
      lowerHalf: [2, 4, 6, 7],
      upperHalf: [9, 10, 12, 14],
      excludedMedian: null,
      q1: 5,
      q3: 11,
      interquartileRange: 6,
      countKind: 'even',
    });
    expect(PRIMARY_IQR_MODELS.even.observations).toEqual(PRIMARY_IQR_CASES.even);
  });

  it('retains repeated observations and supports half-integer quartiles', () => {
    expect(calculatePrimaryInterquartileRange([8, 1, 4, 2])).toMatchObject({
      sortedObservations: [1, 2, 4, 8],
      lowerHalf: [1, 2],
      upperHalf: [4, 8],
      q1: 1.5,
      q3: 6,
      interquartileRange: 4.5,
    });
    expect(calculatePrimaryInterquartileRange([6, 2, 2, 6])?.interquartileRange).toBe(4);
  });

  it('rejects empty, too-short, non-integer, non-finite, unsafe, and inexact-span input', () => {
    expect(calculatePrimaryInterquartileRange([])).toBeNull();
    expect(calculatePrimaryInterquartileRange([1, 2, 3])).toBeNull();
    expect(calculatePrimaryInterquartileRange([1, 2, 3, 4.5])).toBeNull();
    expect(calculatePrimaryInterquartileRange([1, 2, 3, Number.NaN])).toBeNull();
    expect(calculatePrimaryInterquartileRange([1, 2, 3, Number.POSITIVE_INFINITY])).toBeNull();
    expect(calculatePrimaryInterquartileRange([1, 2, 3, Number.MAX_SAFE_INTEGER + 1])).toBeNull();
    expect(calculatePrimaryInterquartileRange([
      Number.MIN_SAFE_INTEGER, -1, 1, Number.MAX_SAFE_INTEGER,
    ])).toBeNull();
  });
});
