import { describe, expect, it } from 'vitest';
import { getFractionSimplification } from './fraction-simplification.model';

describe('getFractionSimplification', () => {
  it('divides numerator and denominator by their greatest common divisor', () => {
    expect(getFractionSimplification(10, 15)).toEqual({
      numerator: 10,
      denominator: 15,
      greatestCommonDivisor: 5,
      simplifiedNumerator: 2,
      simplifiedDenominator: 3,
      alreadySimplest: false,
    });
    expect(getFractionSimplification(12, 18)).toMatchObject({
      greatestCommonDivisor: 6,
      simplifiedNumerator: 2,
      simplifiedDenominator: 3,
      alreadySimplest: false,
    });
  });

  it('keeps a proper fraction unchanged when it already has no common factor', () => {
    expect(getFractionSimplification(2, 3)).toMatchObject({
      greatestCommonDivisor: 1,
      simplifiedNumerator: 2,
      simplifiedDenominator: 3,
      alreadySimplest: true,
    });
  });

  it('accepts the smallest and largest valid demonstration endpoints', () => {
    expect(getFractionSimplification(1, 2)).toMatchObject({
      simplifiedNumerator: 1,
      simplifiedDenominator: 2,
      alreadySimplest: true,
    });
    expect(getFractionSimplification(19, 20)).toMatchObject({
      simplifiedNumerator: 19,
      simplifiedDenominator: 20,
      alreadySimplest: true,
    });
  });

  it('preserves the fraction value and produces coprime reduced terms throughout the valid range', () => {
    for (let denominator = 2; denominator <= 20; denominator += 1) {
      for (let numerator = 1; numerator < denominator; numerator += 1) {
        const result = getFractionSimplification(numerator, denominator);
        expect(result).not.toBeNull();
        if (!result) continue;
        expect(numerator * result.simplifiedDenominator)
          .toBe(denominator * result.simplifiedNumerator);
        expect(result.greatestCommonDivisor).toBeGreaterThanOrEqual(1);
        for (let factor = 2; factor <= result.simplifiedNumerator; factor += 1) {
          expect(result.simplifiedNumerator % factor === 0 && result.simplifiedDenominator % factor === 0).toBe(false);
        }
        expect(result.alreadySimplest).toBe(result.greatestCommonDivisor === 1);
      }
    }
  });

  it.each([
    [0, 5], [-1, 5], [5, 5], [6, 5], [1, 1], [1, 21],
    [1.5, 4], [1, 4.5], [Number.NaN, 4], [1, Number.POSITIVE_INFINITY],
    [Number.NEGATIVE_INFINITY, 7],
  ])('rejects invalid fraction %s/%s', (numerator, denominator) => {
    expect(getFractionSimplification(numerator, denominator)).toBeNull();
  });
});
