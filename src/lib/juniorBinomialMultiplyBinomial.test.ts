import { describe, expect, it } from 'vitest';
import { computeJuniorBinomialMultiplyBinomial } from './juniorBinomialMultiplyBinomial';

describe('两个二项式相乘模型', () => {
  it('逐项分配默认示例并合并中间同类项', () => {
    const result = computeJuniorBinomialMultiplyBinomial(2, 3, 1, 4);
    expect(result.inputExpression).toBe('(2x + 3)(x + 4)');
    expect([result.firstProduct, result.outerProduct, result.innerProduct, result.lastProduct]).toEqual([2, 8, 3, 12]);
    expect(result.fourTermExpression).toBe('2x² + 8x + 3x + 12');
    expect(result.combineLikeTerms).toBe('8x + 3x = 11x');
    expect(result.expandedExpression).toBe('2x² + 11x + 12');
  });

  it('系数为一时省略乘数，并处理所有 1 和 6 边界', () => {
    expect(computeJuniorBinomialMultiplyBinomial(1, 1, 1, 1)).toMatchObject({
      inputExpression: '(x + 1)(x + 1)',
      expandedExpression: 'x² + 2x + 1',
    });
    expect(computeJuniorBinomialMultiplyBinomial(6, 6, 6, 6)).toMatchObject({
      firstProduct: 36,
      outerProduct: 36,
      innerProduct: 36,
      lastProduct: 36,
      middleCoefficient: 72,
      expandedExpression: '36x² + 72x + 36',
    });
  });

  it('拒绝零、负数、非整数和超出 1–6 的系数', () => {
    for (const values of [
      [0, 3, 1, 4], [-1, 3, 1, 4], [1.5, 3, 1, 4], [7, 3, 1, 4],
      [2, 0, 1, 4], [2, 3, 0, 4], [2, 3, 1, 7],
    ] as [number, number, number, number][]) {
      expect(() => computeJuniorBinomialMultiplyBinomial(...values)).toThrow(RangeError);
    }
  });
});
