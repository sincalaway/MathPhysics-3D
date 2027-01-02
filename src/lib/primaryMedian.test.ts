import { describe, expect, it } from 'vitest';
import {
  calculatePrimaryMedian,
  PRIMARY_MEDIAN_CASES,
  PRIMARY_MEDIAN_MODELS,
} from './primaryMedian';

describe('primary median from fixed integer records', () => {
  it('uses the one central value when the record count is odd', () => {
    expect(PRIMARY_MEDIAN_MODELS.odd).toMatchObject({
      observations: [12, 5, 8, 7, 5, 9, 14],
      sortedObservations: [5, 5, 7, 8, 9, 12, 14],
      middleIndices: [3],
      middleValues: [8],
      median: 8,
      countKind: 'odd',
    });
  });

  it('averages the two central values when the record count is even', () => {
    expect(PRIMARY_MEDIAN_MODELS.even).toMatchObject({
      observations: [10, 2, 7, 4, 12, 6],
      sortedObservations: [2, 4, 6, 7, 10, 12],
      middleIndices: [2, 3],
      middleValues: [6, 7],
      median: 6.5,
      countKind: 'even',
    });
  });

  it('keeps repeated records and sorts without changing the input', () => {
    const input = [8, 3, 3, 1, 5];
    const model = calculatePrimaryMedian(input);
    expect(model?.sortedObservations).toEqual([1, 3, 3, 5, 8]);
    expect(model?.middleValues).toEqual([3]);
    expect(input).toEqual([8, 3, 3, 1, 5]);
  });

  it.each([
    { input: [] as number[] },
    { input: [1, Number.NaN] },
    { input: [1, Number.POSITIVE_INFINITY] },
  ])('rejects invalid data $input', ({ input }) => {
    expect(calculatePrimaryMedian(input)).toBeNull();
  });

  it('exports fixed case data matching the documented examples', () => {
    expect(PRIMARY_MEDIAN_CASES.odd).toHaveLength(7);
    expect(PRIMARY_MEDIAN_CASES.even).toHaveLength(6);
    expect(PRIMARY_MEDIAN_CASES.odd.every(Number.isInteger)).toBe(true);
    expect(PRIMARY_MEDIAN_CASES.even.every(Number.isInteger)).toBe(true);
  });
});
