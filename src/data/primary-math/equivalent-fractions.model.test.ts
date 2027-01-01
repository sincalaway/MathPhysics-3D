import { describe, expect, it } from 'vitest';
import { getEquivalentFraction } from './equivalent-fractions.model';

describe('getEquivalentFraction', () => {
  it('multiplies numerator and denominator by the same positive integer', () => {
    expect(getEquivalentFraction(1, 2, 2)).toEqual({
      numerator: 1, denominator: 2, multiplier: 2,
      equivalentNumerator: 2, equivalentDenominator: 4,
    });
    expect(getEquivalentFraction(2, 3, 3)?.equivalentNumerator).toBe(6);
    expect(getEquivalentFraction(2, 3, 3)?.equivalentDenominator).toBe(9);
  });

  it('preserves zero and the whole at numerator endpoints', () => {
    expect(getEquivalentFraction(0, 8, 4)).toMatchObject({ equivalentNumerator: 0, equivalentDenominator: 32 });
    expect(getEquivalentFraction(8, 8, 3)).toMatchObject({ equivalentNumerator: 24, equivalentDenominator: 24 });
  });

  it('accepts inclusive denominator and multiplier boundaries', () => {
    expect(getEquivalentFraction(0, 2, 2)).not.toBeNull();
    expect(getEquivalentFraction(10, 10, 6)).toMatchObject({ equivalentNumerator: 60, equivalentDenominator: 60 });
  });

  it.each([
    [-1, 4, 2], [5, 4, 2], [1, 1, 2], [1, 11, 2],
    [1, 4, 1], [1, 4, 0], [1, 4, 7],
    [1.5, 4, 2], [1, 4.5, 2], [1, 4, 2.5],
    [Number.NaN, 4, 2], [1, Number.POSITIVE_INFINITY, 2], [1, 4, Number.NEGATIVE_INFINITY],
  ])('rejects invalid input %s/%s with multiplier %s', (a, n, k) => {
    expect(getEquivalentFraction(a, n, k)).toBeNull();
  });
});
