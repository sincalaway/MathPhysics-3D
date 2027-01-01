import { describe, expect, it } from 'vitest';
import { getSameDenominatorFractionSubtraction } from './fraction-subtraction-same-denominator.model';

describe('同分母分数减法模型', () => {
  it('计算默认的 7/8 - 2/8 = 5/8', () => {
    expect(getSameDenominatorFractionSubtraction(2, 7, 8)).toEqual({
      subtrahendNumerator: 2,
      minuendNumerator: 7,
      differenceNumerator: 5,
      denominator: 8,
    });
  });

  it.each([
    [0, 0, 8, 0],
    [0, 7, 8, 7],
    [8, 8, 8, 0],
  ])('保留零分子与相等端点：a=%s，b=%s，n=%s，差分子=%s', (a, b, n, differenceNumerator) => {
    expect(getSameDenominatorFractionSubtraction(a, b, n)).toEqual({
      subtrahendNumerator: a,
      minuendNumerator: b,
      differenceNumerator,
      denominator: n,
    });
  });

  it.each([
    [0, 0, 2],
    [0, 1, 2],
    [11, 11, 12],
    [0, 12, 12],
  ])('支持分母和分子的有效边界：a=%s，b=%s，n=%s', (a, b, n) => {
    expect(getSameDenominatorFractionSubtraction(a, b, n)).toEqual({
      subtrahendNumerator: a,
      minuendNumerator: b,
      differenceNumerator: b - a,
      denominator: n,
    });
  });

  it.each([
    [-1, 0, 8],
    [1, -1, 8],
    [3, 2, 8],
    [0, 9, 8],
    [9, 9, 8],
    [1.5, 2, 8],
    [1, 2.5, 8],
    [1, 2, 2.5],
    [0, 1, 1],
    [0, 1, 13],
    [Number.NaN, 0, 8],
    [1, Number.NaN, 8],
    [1, 2, Number.NaN],
    [Number.POSITIVE_INFINITY, 1, 8],
    [1, Number.NEGATIVE_INFINITY, 8],
    [1, 2, Number.POSITIVE_INFINITY],
  ])('拒绝负数、小数、非有限数、越界或会产生负结果的参数：a=%s，b=%s，n=%s', (a, b, n) => {
    expect(getSameDenominatorFractionSubtraction(a, b, n)).toBeNull();
  });
});
