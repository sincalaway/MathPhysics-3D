import { describe, expect, it } from 'vitest';
import { formatIntegerTimesProperFractionResult, getIntegerTimesProperFraction } from './integer-times-proper-fraction.model';

describe('getIntegerTimesProperFraction', () => {
  it('counts repeated equal groups and expresses an improper result as a mixed number without reducing', () => {
    const state = getIntegerTimesProperFraction(6, 4, 11);
    expect(state).toEqual({
      multiplier: 6,
      numerator: 4,
      denominator: 11,
      repeatedPartCount: 24,
      productNumerator: 24,
      productDenominator: 11,
      wholeUnits: 2,
      remainder: 2,
    });
    expect(formatIntegerTimesProperFractionResult(state!)).toBe('2 2/11');
  });

  it('keeps a proper-fraction result and its denominator unchanged', () => {
    const state = getIntegerTimesProperFraction(2, 1, 6);
    expect(state).toMatchObject({ productNumerator: 2, productDenominator: 6, wholeUnits: 0, remainder: 2 });
    expect(formatIntegerTimesProperFractionResult(state!)).toBe('2/6');
  });

  it('expresses an exact whole number without inventing a fractional remainder', () => {
    const state = getIntegerTimesProperFraction(6, 2, 3);
    expect(state).toMatchObject({ productNumerator: 12, productDenominator: 3, wholeUnits: 4, remainder: 0 });
    expect(formatIntegerTimesProperFractionResult(state!)).toBe('4');
  });

  it('accepts the smallest and largest valid inputs', () => {
    expect(getIntegerTimesProperFraction(1, 1, 2)).toMatchObject({ productNumerator: 1, productDenominator: 2 });
    expect(getIntegerTimesProperFraction(6, 11, 12)).toMatchObject({ productNumerator: 66, productDenominator: 12, wholeUnits: 5, remainder: 6 });
  });

  it('preserves n×(a/b)=(n×a)/b across the bounded input range', () => {
    for (let multiplier = 1; multiplier <= 6; multiplier += 1) {
      for (let denominator = 2; denominator <= 12; denominator += 1) {
        for (let numerator = 1; numerator < denominator; numerator += 1) {
          const state = getIntegerTimesProperFraction(multiplier, numerator, denominator);
          expect(state).not.toBeNull();
          if (!state) continue;
          expect(state.productNumerator).toBe(multiplier * numerator);
          expect(state.productDenominator).toBe(denominator);
          expect(state.repeatedPartCount).toBe(multiplier * numerator);
          expect(state.wholeUnits * denominator + state.remainder).toBe(state.productNumerator);
          expect(state.remainder).toBeGreaterThanOrEqual(0);
          expect(state.remainder).toBeLessThan(denominator);
        }
      }
    }
  });

  it.each([
    [0, 1, 2], [-1, 1, 2], [7, 1, 2], [1.5, 1, 2],
    [1, 0, 2], [1, -1, 2], [1, 2, 2], [1, 1.5, 3],
    [1, 1, 1], [1, 1, 13], [1, Number.NaN, 3], [1, 2, Number.POSITIVE_INFINITY],
  ])('rejects out-of-scope or non-integer input (%s, %s/%s)', (multiplier, numerator, denominator) => {
    expect(getIntegerTimesProperFraction(multiplier, numerator, denominator)).toBeNull();
  });
});
