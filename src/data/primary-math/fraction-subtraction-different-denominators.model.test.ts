import { describe, expect, it } from 'vitest';
import { getDifferentDenominatorFractionSubtraction } from './fraction-subtraction-different-denominators.model';

describe('异分母分数减法模型', () => {
  it('把 3/4 和 1/3 通分后得到 9/12 − 4/12 = 5/12', () => {
    expect(getDifferentDenominatorFractionSubtraction(3, 4, 1, 3)).toEqual({
      numeratorA: 3,
      denominatorA: 4,
      numeratorB: 1,
      denominatorB: 3,
      leastCommonDenominator: 12,
      multiplierA: 3,
      multiplierB: 4,
      equivalentNumeratorA: 9,
      equivalentNumeratorB: 4,
      differenceNumerator: 5,
    });
  });

  it.each([
    [1, 2, 1, 4, 4, 2, 1, 1],
    [2, 3, 1, 6, 6, 4, 1, 3],
    [1, 2, 2, 4, 4, 2, 2, 0],
    [0, 3, 0, 4, 12, 0, 0, 0],
    [1, 4, 0, 6, 12, 3, 0, 3],
  ])('正确处理公倍数、相等分数或零分子：%s/%s − %s/%s', (a, n, b, m, lcd, eqA, eqB, difference) => {
    expect(getDifferentDenominatorFractionSubtraction(a, n, b, m)).toMatchObject({
      leastCommonDenominator: lcd,
      equivalentNumeratorA: eqA,
      equivalentNumeratorB: eqB,
      differenceNumerator: difference,
    });
  });

  it.each([
    [-1, 3, 0, 4],
    [3, 3, 0, 4],
    [1, 3, 4, 4],
    [1, 4, 1, 3],
    [1, 3, 1, 3],
    [1, 1, 0, 4],
    [1, 11, 0, 4],
    [1.5, 3, 0, 4],
    [1, 3.5, 0, 4],
    [Number.NaN, 3, 0, 4],
    [1, 3, Number.POSITIVE_INFINITY, 4],
    [1, 3, 0, Number.NEGATIVE_INFINITY],
  ])('拒绝负数、非真分数、负差、相同分母、超界或非有限参数：%s/%s − %s/%s', (a, n, b, m) => {
    expect(getDifferentDenominatorFractionSubtraction(a, n, b, m)).toBeNull();
  });
});
