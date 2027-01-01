import { describe, expect, it } from 'vitest';
import {
  formatMixedNumber,
  fromImproperFraction,
  fromMixedNumber,
} from './improper-fraction-mixed-number.model';

describe('improper fraction and mixed number conversion', () => {
  it('converts 8/5 to 1 3/5', () => {
    const state = fromImproperFraction(8, 5);
    expect(state).toEqual({ numerator: 8, denominator: 5, whole: 1, remainder: 3 });
    expect(formatMixedNumber(state!)).toBe('1 3/5');
  });

  it('converts 12/4 to the integer 3', () => {
    const state = fromImproperFraction(12, 4);
    expect(state).toEqual({ numerator: 12, denominator: 4, whole: 3, remainder: 0 });
    expect(formatMixedNumber(state!)).toBe('3');
  });

  it('converts 2 2/7 to 16/7', () => {
    const state = fromMixedNumber(2, 2, 7);
    expect(state).toEqual({ numerator: 16, denominator: 7, whole: 2, remainder: 2 });
    expect(formatMixedNumber(state!)).toBe('2 2/7');
  });

  it('accepts the smallest and largest valid values', () => {
    expect(fromMixedNumber(1, 0, 2)).toEqual({ numerator: 2, denominator: 2, whole: 1, remainder: 0 });
    expect(fromMixedNumber(4, 11, 12)).toEqual({ numerator: 59, denominator: 12, whole: 4, remainder: 11 });
    expect(fromImproperFraction(2, 2)).toEqual({ numerator: 2, denominator: 2, whole: 1, remainder: 0 });
    expect(fromImproperFraction(59, 12)).toEqual({ numerator: 59, denominator: 12, whole: 4, remainder: 11 });
  });

  it('round-trips every allowed denominator, whole, and remainder in both directions', () => {
    for (let denominator = 2; denominator <= 12; denominator += 1) {
      for (let whole = 1; whole <= 4; whole += 1) {
        for (let remainder = 0; remainder < denominator; remainder += 1) {
          const fromMixed = fromMixedNumber(whole, remainder, denominator);
          expect(fromMixed).not.toBeNull();
          if (!fromMixed) continue;

          expect(fromMixed.numerator).toBe(whole * denominator + remainder);
          expect(fromMixed.whole * denominator + fromMixed.remainder).toBe(fromMixed.numerator);
          expect(fromImproperFraction(fromMixed.numerator, denominator)).toEqual(fromMixed);

          const fromImproper = fromImproperFraction(whole * denominator + remainder, denominator);
          expect(fromImproper).toEqual(fromMixed);
        }
      }
    }
  });

  it.each([
    [1, 1], [5, 1], [1, 13], [0, 2], [1, 2], [61, 12],
    [-1, 2], [1.5, 2], [Number.NaN, 2], [Number.POSITIVE_INFINITY, 2],
  ])('rejects invalid improper fraction %s/%s', (numerator, denominator) => {
    expect(fromImproperFraction(numerator, denominator)).toBeNull();
  });

  it.each([
    [0, 0, 2], [5, 0, 2], [1, -1, 2], [1, 2, 2], [1, 0, 1],
    [1, 0, 13], [1.5, 0, 2], [1, 0.5, 2], [1, 0, Number.NaN],
    [1, 0, Number.POSITIVE_INFINITY],
  ])('rejects invalid mixed number (%s, %s/%s)', (whole, remainder, denominator) => {
    expect(fromMixedNumber(whole, remainder, denominator)).toBeNull();
  });
});
