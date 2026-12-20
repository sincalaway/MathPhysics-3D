import { describe, expect, it } from 'vitest';
import { computeJuniorCombineLikeTerms } from './juniorCombineLikeTerms';

describe('初中合并同类项模型', () => {
  it('按字母部分和指数分成 x²、x、常数三组，默认例题系数相加', () => {
    const result = computeJuniorCombineLikeTerms(-2, 3, -1);
    expect(result.groups.map(({ key, monomial, coefficientSum }) => [key, monomial, coefficientSum])).toEqual([
      ['quadratic', 'x²', 1],
      ['linear', 'x', 5],
      ['constant', '1', 4],
    ]);
    expect(result.inputExpression).toBe('−2x² + 3x² + 3x + 2x − 1 + 5');
    expect(result.simplifiedExpression).toBe('x² + 5x + 4');
  });

  it('x² 项、x 项和常数项保持不同类别，不相互合并', () => {
    const result = computeJuniorCombineLikeTerms(1, -1, -5);
    expect(result.groups.map(({ coefficientSum }) => coefficientSum)).toEqual([4, 1, 0]);
    expect(result.simplifiedExpression).toBe('4x² + x');
  });

  it('系数相反时该类项抵消并从化简结果中省略', () => {
    const result = computeJuniorCombineLikeTerms(-3, -2, -5);
    expect(result.groups.map(({ coefficientSum }) => coefficientSum)).toEqual([0, 0, 0]);
    expect(result.simplifiedExpression).toBe('0');
  });

  it('系数为正负一时不显示多余的 1，半整数结果保持准确', () => {
    expect(computeJuniorCombineLikeTerms(-4, -3.5, -4.5).simplifiedExpression).toBe('−x² − 1.5x + 0.5');
    expect(computeJuniorCombineLikeTerms(2.5, -4.5, 0).simplifiedExpression).toBe('5.5x² − 2.5x + 5');
  });

  it('把负零规范成零，并拒绝非有限、越界或不符合半步范围的输入', () => {
    expect(computeJuniorCombineLikeTerms(-0, 0, 0).a).toBe(0);
    expect(() => computeJuniorCombineLikeTerms(Number.NaN, 0, 0)).toThrow(RangeError);
    expect(() => computeJuniorCombineLikeTerms(0, Number.POSITIVE_INFINITY, 0)).toThrow(RangeError);
    expect(() => computeJuniorCombineLikeTerms(5.5, 0, 0)).toThrow(RangeError);
    expect(() => computeJuniorCombineLikeTerms(0, 0.25, 0)).toThrow(RangeError);
  });
});
