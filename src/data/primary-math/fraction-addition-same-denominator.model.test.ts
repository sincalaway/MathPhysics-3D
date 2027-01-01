import { describe, expect, it } from 'vitest';
import { getSameDenominatorFractionAddition } from './fraction-addition-same-denominator.model';

describe('同分母分数加法模型', () => {
  it('计算默认的 3/8 + 2/8 = 5/8', () => {
    expect(getSameDenominatorFractionAddition(3, 2, 8)).toEqual({
      numeratorA: 3,
      numeratorB: 2,
      sumNumerator: 5,
      denominator: 8,
    });
  });

  it.each([
    [0, 2, 8, 2],
    [3, 0, 8, 3],
    [0, 0, 8, 0],
  ])('支持零分子：a=%s，b=%s，n=%s，和分子=%s', (a, b, n, sumNumerator) => {
    expect(getSameDenominatorFractionAddition(a, b, n)).toEqual({
      numeratorA: a,
      numeratorB: b,
      sumNumerator,
      denominator: n,
    });
  });

  it('a+b=n 时保留 8/8，不约分', () => {
    expect(getSameDenominatorFractionAddition(3, 5, 8)).toEqual({
      numeratorA: 3,
      numeratorB: 5,
      sumNumerator: 8,
      denominator: 8,
    });
  });

  it.each([
    [0, 0, 2],
    [1, 11, 12],
    [6, 6, 12],
  ])('支持分母边界及其有效分子：a=%s，b=%s，n=%s', (a, b, n) => {
    expect(getSameDenominatorFractionAddition(a, b, n)).toEqual({
      numeratorA: a,
      numeratorB: b,
      sumNumerator: a + b,
      denominator: n,
    });
  });

  it.each([
    [-1, 2, 8],
    [2, -1, 8],
    [0.5, 2, 8],
    [2, 0.5, 8],
    [2, 3, 8.5],
    [2, 3, 1],
    [2, 3, 13],
    [9, 0, 8],
    [0, 9, 8],
    [5, 4, 8],
    [Number.NaN, 2, 8],
    [2, Number.NaN, 8],
    [2, 3, Number.NaN],
    [Number.POSITIVE_INFINITY, 2, 8],
    [2, Number.NEGATIVE_INFINITY, 8],
    [2, 3, Number.POSITIVE_INFINITY],
  ])('拒绝负数、小数、非有限数、越界或超出一整体：a=%s，b=%s，n=%s', (a, b, n) => {
    expect(getSameDenominatorFractionAddition(a, b, n)).toBeNull();
  });
});
