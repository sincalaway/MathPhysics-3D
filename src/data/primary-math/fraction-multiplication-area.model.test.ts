import { describe, expect, it } from 'vitest';
import { getFractionMultiplicationArea } from './fraction-multiplication-area.model';

describe('getFractionMultiplicationArea', () => {
  it('counts the rectangle overlap and reduces the exact product', () => {
    expect(getFractionMultiplicationArea(2, 3, 3, 5)).toEqual({
      numeratorA: 2,
      denominatorA: 3,
      numeratorB: 3,
      denominatorB: 5,
      productNumerator: 6,
      productDenominator: 15,
      greatestCommonDivisor: 3,
      simplifiedNumerator: 2,
      simplifiedDenominator: 5,
      overlapCellCount: 6,
      totalCellCount: 15,
    });
  });

  it('keeps an already reduced product unchanged', () => {
    expect(getFractionMultiplicationArea(1, 2, 1, 3)).toMatchObject({
      productNumerator: 1,
      productDenominator: 6,
      greatestCommonDivisor: 1,
      simplifiedNumerator: 1,
      simplifiedDenominator: 6,
      overlapCellCount: 1,
      totalCellCount: 6,
    });
  });

  it('accepts the smallest and largest valid demonstration fractions', () => {
    expect(getFractionMultiplicationArea(1, 2, 1, 2)).toMatchObject({
      productNumerator: 1,
      productDenominator: 4,
      simplifiedNumerator: 1,
      simplifiedDenominator: 4,
    });
    expect(getFractionMultiplicationArea(11, 12, 10, 11)).toMatchObject({
      productNumerator: 110,
      productDenominator: 132,
      greatestCommonDivisor: 22,
      simplifiedNumerator: 5,
      simplifiedDenominator: 6,
      overlapCellCount: 110,
      totalCellCount: 132,
    });
  });

  it('preserves the exact value and the grid interpretation across the valid range', () => {
    for (let denominatorA = 2; denominatorA <= 12; denominatorA += 1) {
      for (let numeratorA = 1; numeratorA < denominatorA; numeratorA += 1) {
        for (let denominatorB = 2; denominatorB <= 12; denominatorB += 1) {
          for (let numeratorB = 1; numeratorB < denominatorB; numeratorB += 1) {
            const result = getFractionMultiplicationArea(numeratorA, denominatorA, numeratorB, denominatorB);
            expect(result).not.toBeNull();
            if (!result) continue;
            expect(result.totalCellCount).toBe(denominatorA * denominatorB);
            expect(result.overlapCellCount).toBe(numeratorA * numeratorB);
            expect(result.productNumerator * result.simplifiedDenominator)
              .toBe(result.productDenominator * result.simplifiedNumerator);
            expect(result.greatestCommonDivisor).toBeGreaterThanOrEqual(1);
            expect(result.simplifiedNumerator).toBeGreaterThanOrEqual(1);
            expect(result.simplifiedNumerator).toBeLessThan(result.simplifiedDenominator);
            for (let factor = 2; factor <= result.simplifiedNumerator; factor += 1) {
              expect(result.simplifiedNumerator % factor === 0 && result.simplifiedDenominator % factor === 0).toBe(false);
            }
          }
        }
      }
    }
  });

  it.each([
    [0, 3, 1, 2], [-1, 3, 1, 2], [3, 3, 1, 2], [4, 3, 1, 2],
    [1, 1, 1, 2], [1, 13, 1, 2], [1, 3, 0, 2], [1, 3, 2, 2],
    [1, 3, 1, 1], [1, 3, 1, 13], [1.5, 3, 1, 2], [1, 3.5, 1, 2],
    [1, 3, Number.NaN, 2], [1, 3, 1, Number.POSITIVE_INFINITY],
  ])('rejects invalid input (%s/%s) × (%s/%s)', (numeratorA, denominatorA, numeratorB, denominatorB) => {
    expect(getFractionMultiplicationArea(numeratorA, denominatorA, numeratorB, denominatorB)).toBeNull();
  });
});
