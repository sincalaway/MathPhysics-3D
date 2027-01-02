import { describe, expect, it } from 'vitest';
import {
  calculatePrimaryMode,
  PRIMARY_MODE_CASES,
  PRIMARY_MODE_MODELS,
} from './primaryMode';

describe('primary mode from fixed integer records', () => {
  it('counts every record and returns the unique value with highest frequency', () => {
    expect(PRIMARY_MODE_MODELS.unique).toMatchObject({
      observations: [4, 6, 3, 6, 5, 6, 3],
      sortedObservations: [3, 3, 4, 5, 6, 6, 6],
      frequencies: [
        { value: 3, frequency: 2 },
        { value: 4, frequency: 1 },
        { value: 5, frequency: 1 },
        { value: 6, frequency: 3 },
      ],
      maximumFrequency: 3,
      modes: [6],
      hasMode: true,
    });
  });

  it('returns every value tied at the highest frequency', () => {
    expect(PRIMARY_MODE_MODELS.multiple).toMatchObject({
      sortedObservations: [1, 1, 2, 2, 3, 4],
      frequencies: [
        { value: 1, frequency: 2 },
        { value: 2, frequency: 2 },
        { value: 3, frequency: 1 },
        { value: 4, frequency: 1 },
      ],
      maximumFrequency: 2,
      modes: [1, 2],
      hasMode: true,
    });
  });

  it('reports no mode when distinct values all have the same frequency', () => {
    expect(PRIMARY_MODE_MODELS.none).toMatchObject({
      sortedObservations: [2, 5, 7, 9],
      frequencies: [
        { value: 2, frequency: 1 },
        { value: 5, frequency: 1 },
        { value: 7, frequency: 1 },
        { value: 9, frequency: 1 },
      ],
      maximumFrequency: 1,
      modes: [],
      hasMode: false,
    });
  });

  it('treats a sole repeated value as the unique mode', () => {
    expect(calculatePrimaryMode([5, 5, 5])).toMatchObject({
      frequencies: [{ value: 5, frequency: 3 }],
      maximumFrequency: 3,
      modes: [5],
      hasMode: true,
    });
  });

  it('keeps repeated records and does not mutate the original input', () => {
    const input = [8, 3, 3, 1, 8, 8];
    const model = calculatePrimaryMode(input);
    expect(model?.sortedObservations).toEqual([1, 3, 3, 8, 8, 8]);
    expect(model?.frequencies).toEqual([
      { value: 1, frequency: 1 },
      { value: 3, frequency: 2 },
      { value: 8, frequency: 3 },
    ]);
    expect(input).toEqual([8, 3, 3, 1, 8, 8]);
  });

  it.each([
    { input: [] as number[] },
    { input: [1, Number.NaN] },
    { input: [1, Number.POSITIVE_INFINITY] },
    { input: [1, Number.MAX_SAFE_INTEGER + 1] },
  ])('rejects empty or non-safe-integer data $input', ({ input }) => {
    expect(calculatePrimaryMode(input)).toBeNull();
  });

  it('exports fixed integer cases matching the documented examples', () => {
    expect(Object.values(PRIMARY_MODE_CASES).map((values) => values.length)).toEqual([7, 6, 4]);
    expect(Object.values(PRIMARY_MODE_CASES).every((values) => values.every(Number.isSafeInteger))).toBe(true);
  });
});
