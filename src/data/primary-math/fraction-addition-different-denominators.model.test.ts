import { describe, expect, it } from 'vitest';
import { getDifferentDenominatorFractionAddition } from './fraction-addition-different-denominators.model';

describe('异分母分数加法模型', () => {
  it('把 1/3 和 1/4 通分后得到 4/12 + 3/12 = 7/12', () => {
    expect(getDifferentDenominatorFractionAddition(1, 3, 1, 4)).toEqual({
      numeratorA: 1,
      denominatorA: 3,
      numeratorB: 1,
      denominatorB: 4,
      leastCommonDenominator: 12,
      multiplierA: 4,
      multiplierB: 3,
      equivalentNumeratorA: 4,
      equivalentNumeratorB: 3,
      sumNumerator: 7,
    });
  });

  it.each([
    [1, 2, 1, 4, 4, 2, 1, 3],
    [2, 6, 1, 8, 24, 8, 3, 11],
    [0, 3, 1, 4, 12, 0, 3, 3],
    [0, 2, 0, 5, 10, 0, 0, 0],
  ])('正确处理整除、共有因子或零分子：%s/%s + %s/%s', (a, n, b, m, lcd, eqA, eqB, sum) => {
    expect(getDifferentDenominatorFractionAddition(a, n, b, m)).toMatchObject({
      leastCommonDenominator: lcd,
      equivalentNumeratorA: eqA,
      equivalentNumeratorB: eqB,
      sumNumerator: sum,
    });
  });

  it('允许结果恰好等于一个整体并保留公分母形式', () => {
    expect(getDifferentDenominatorFractionAddition(1, 2, 2, 4)).toMatchObject({
      leastCommonDenominator: 4,
      equivalentNumeratorA: 2,
      equivalentNumeratorB: 2,
      sumNumerator: 4,
    });
  });

  it.each([
    [-1, 3, 1, 4],
    [3, 3, 1, 4],
    [1, 3, 4, 4],
    [2, 3, 2, 4],
    [1, 3, 1, 3],
    [1, 1, 1, 4],
    [1, 11, 1, 4],
    [1.5, 3, 1, 4],
    [1, 3.5, 1, 4],
    [Number.NaN, 3, 1, 4],
    [1, 3, Number.POSITIVE_INFINITY, 4],
    [1, 3, 1, Number.NEGATIVE_INFINITY],
  ])('拒绝非真分数、相同分母、超界或非有限参数：%s/%s + %s/%s', (a, n, b, m) => {
    expect(getDifferentDenominatorFractionAddition(a, n, b, m)).toBeNull();
  });
});
