import { describe, expect, it } from 'vitest';
import { computeJuniorDifferenceOfSquares } from './juniorDifferenceOfSquares';

describe('平方差公式模型', () => {
  it('逐项展开默认共轭二项式并让中间项相消', () => {
    expect(computeJuniorDifferenceOfSquares(4)).toEqual({
      a: 4,
      square: 16,
      inputExpression: '(x + 4)(x − 4)',
      firstDistribution: 'x·x=x²',
      outerDistribution: 'x·(−4)=−4x',
      innerDistribution: '4·x=4x',
      lastDistribution: '4·(−4)=−16',
      fourTermExpression: 'x² − 4x + 4x − 16',
      cancelOpposites: '−4x + 4x = 0',
      expandedExpression: 'x² − 16',
    });
  });

  it('系数为一时省略乘数，并正确处理参数两端', () => {
    expect(computeJuniorDifferenceOfSquares(1)).toMatchObject({
      inputExpression: '(x + 1)(x − 1)',
      outerDistribution: 'x·(−1)=−x',
      innerDistribution: '1·x=x',
      cancelOpposites: '−x + x = 0',
      expandedExpression: 'x² − 1',
    });
    expect(computeJuniorDifferenceOfSquares(6)).toMatchObject({
      square: 36,
      fourTermExpression: 'x² − 6x + 6x − 36',
      expandedExpression: 'x² − 36',
    });
  });

  it('拒绝零、负数、非整数及超出 1–6 的参数', () => {
    for (const value of [0, -1, 1.5, 7, Number.NaN]) {
      expect(() => computeJuniorDifferenceOfSquares(value)).toThrow(RangeError);
    }
  });
});
