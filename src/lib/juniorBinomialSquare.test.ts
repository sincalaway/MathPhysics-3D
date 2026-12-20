import { describe, expect, it } from 'vitest';
import { computeJuniorBinomialSquare } from './juniorBinomialSquare';

describe('完全平方公式模型', () => {
  it('展开加号二项式并将两个相同交叉项合并为正的两倍乘积', () => {
    expect(computeJuniorBinomialSquare(4, 1)).toEqual({
      a: 4,
      sign: 1,
      square: 16,
      inputExpression: '(x + 4)²',
      productExpression: '(x + 4)(x + 4)',
      firstDistribution: 'x·x=x²',
      outerDistribution: 'x·(4)=4x',
      innerDistribution: '4·x=4x',
      lastDistribution: '(4)·(4)=16',
      fourTermExpression: 'x² + 4x + 4x + 16',
      combineLikeTerms: '4x + 4x = 8x',
      expandedExpression: 'x² + 8x + 16',
    });
  });

  it('展开减号二项式时两个交叉项均为负，而末项仍为正平方', () => {
    expect(computeJuniorBinomialSquare(5, -1)).toMatchObject({
      inputExpression: '(x − 5)²',
      productExpression: '(x − 5)(x − 5)',
      outerDistribution: 'x·(−5)=−5x',
      innerDistribution: '−5·x=−5x',
      lastDistribution: '(−5)·(−5)=25',
      fourTermExpression: 'x² − 5x − 5x + 25',
      combineLikeTerms: '−5x − 5x = −10x',
      expandedExpression: 'x² − 10x + 25',
    });
  });

  it('系数为一时省略 1x，并正确处理参数两端', () => {
    expect(computeJuniorBinomialSquare(1, 1)).toMatchObject({
      outerDistribution: 'x·(1)=x',
      combineLikeTerms: 'x + x = 2x',
      expandedExpression: 'x² + 2x + 1',
    });
    expect(computeJuniorBinomialSquare(6, -1)).toMatchObject({
      square: 36,
      combineLikeTerms: '−6x − 6x = −12x',
      expandedExpression: 'x² − 12x + 36',
    });
  });

  it('拒绝非整数、越界参数和不是正负一的符号值', () => {
    for (const value of [0, -1, 1.5, 7, Number.NaN]) {
      expect(() => computeJuniorBinomialSquare(value)).toThrow(RangeError);
    }
    for (const sign of [0, 2, -2, Number.NaN]) {
      expect(() => computeJuniorBinomialSquare(4, sign)).toThrow(RangeError);
    }
  });
});
