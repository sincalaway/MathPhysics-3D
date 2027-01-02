import { describe, expect, it } from 'vitest';
import { calculatePrimaryRange, PRIMARY_RANGE_CASES, PRIMARY_RANGE_MODELS } from './primaryRange';

describe('calculatePrimaryRange', () => {
  it('uses only the smallest and largest values in a fixed integer record', () => {
    expect(calculatePrimaryRange([9, 4, 16, 7, 12])).toEqual({ count: 5, minimum: 4, maximum: 16, range: 12 });
  });

  it('retains duplicate records while computing the same range for the same endpoints', () => {
    expect(calculatePrimaryRange(PRIMARY_RANGE_CASES.sameEndpointsB)).toEqual({ count: 6, minimum: 4, maximum: 16, range: 12 });
    expect(PRIMARY_RANGE_MODELS.sameEndpointsA.range).toBe(PRIMARY_RANGE_MODELS.sameEndpointsB.range);
    expect(PRIMARY_RANGE_MODELS.sameEndpointsA.minimum).toBe(PRIMARY_RANGE_MODELS.sameEndpointsB.minimum);
    expect(PRIMARY_RANGE_MODELS.sameEndpointsA.maximum).toBe(PRIMARY_RANGE_MODELS.sameEndpointsB.maximum);
  });

  it('returns zero when all recorded integers are equal', () => {
    expect(calculatePrimaryRange([6, 6, 6])).toEqual({ count: 3, minimum: 6, maximum: 6, range: 0 });
  });

  it('does not mutate the input order', () => {
    const observations = [9, 4, 16, 7, 12];
    calculatePrimaryRange(observations);
    expect(observations).toEqual([9, 4, 16, 7, 12]);
  });

  it.each([
    { observations: [] },
    { observations: [1, 2.5] },
    { observations: [1, Number.NaN] },
    { observations: [1, Number.POSITIVE_INFINITY] },
    { observations: [Number.MAX_SAFE_INTEGER + 1] },
    { observations: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER] },
  ])('rejects empty, non-integer, unsafe, or unrepresentable records: $observations', ({ observations }) => {
    expect(calculatePrimaryRange(observations)).toBeNull();
  });
});
