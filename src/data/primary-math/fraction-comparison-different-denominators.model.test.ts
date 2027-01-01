import { describe, expect, it } from 'vitest';
import { getDifferentDenominatorFractionComparison } from './fraction-comparison-different-denominators.model';

describe('异分母真分数通分比较模型', () => {
  it('把 2/3 与 3/5 通分为 10/15 与 9/15，结果为大于', () => {
    expect(getDifferentDenominatorFractionComparison(2, 3, 3, 5)).toEqual({
      numeratorA: 2,
      denominatorA: 3,
      numeratorB: 3,
      denominatorB: 5,
      leastCommonDenominator: 15,
      multiplierA: 5,
      multiplierB: 3,
      equivalentNumeratorA: 10,
      equivalentNumeratorB: 9,
      comparisonSymbol: '>',
    });
  });

  it.each([
    [1, 2, 3, 4, 4, 2, 3, '<'],
    [2, 3, 3, 5, 15, 10, 9, '>'],
    [1, 4, 2, 8, 8, 2, 2, '='],
    [5, 7, 7, 10, 70, 50, 49, '>'],
    [3, 5, 2, 3, 15, 9, 10, '<'],
  ] as const)('通分后精确判断 %s/%s 与 %s/%s', (a, b, c, d, lcd, equivalentA, equivalentB, symbol) => {
    expect(getDifferentDenominatorFractionComparison(a, b, c, d)).toMatchObject({
      leastCommonDenominator: lcd,
      equivalentNumeratorA: equivalentA,
      equivalentNumeratorB: equivalentB,
      comparisonSymbol: symbol,
    });
  });

  it('覆盖 2 到 10 的全部不同分母正真分数，且与交叉相乘比较一致', () => {
    for (let denominatorA = 2; denominatorA <= 10; denominatorA += 1) {
      for (let denominatorB = 2; denominatorB <= 10; denominatorB += 1) {
        if (denominatorA === denominatorB) continue;
        let expectedLcd = Math.max(denominatorA, denominatorB);
        while (expectedLcd % denominatorA !== 0 || expectedLcd % denominatorB !== 0) expectedLcd += 1;
        for (let numeratorA = 1; numeratorA < denominatorA; numeratorA += 1) {
          for (let numeratorB = 1; numeratorB < denominatorB; numeratorB += 1) {
            const result = getDifferentDenominatorFractionComparison(numeratorA, denominatorA, numeratorB, denominatorB);
            const expectedSymbol = numeratorA * denominatorB < numeratorB * denominatorA
              ? '<'
              : numeratorA * denominatorB > numeratorB * denominatorA
                ? '>'
                : '=';

            expect(result).toMatchObject({
              leastCommonDenominator: expectedLcd,
              multiplierA: expectedLcd / denominatorA,
              multiplierB: expectedLcd / denominatorB,
              equivalentNumeratorA: numeratorA * (expectedLcd / denominatorA),
              equivalentNumeratorB: numeratorB * (expectedLcd / denominatorB),
              comparisonSymbol: expectedSymbol,
            });
          }
        }
      }
    }
  });

  it.each([
    [0, 3, 1, 4],
    [-1, 3, 1, 4],
    [3, 3, 1, 4],
    [1, 3, 4, 4],
    [1, 3, 1, 3],
    [1, 1, 1, 4],
    [1, 11, 1, 4],
    [1, 4, 1, 11],
    [1.5, 3, 1, 4],
    [1, 3.5, 1, 4],
    [Number.NaN, 3, 1, 4],
    [1, 3, Number.POSITIVE_INFINITY, 4],
    [1, 3, 1, Number.NEGATIVE_INFINITY],
  ])('拒绝零分子、非真分数、同分母、超界或非有限参数：%s/%s 与 %s/%s', (a, b, c, d) => {
    expect(getDifferentDenominatorFractionComparison(a, b, c, d)).toBeNull();
  });
});
