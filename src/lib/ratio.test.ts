import { describe, expect, it } from 'vitest';
import { calculateRatio } from './ratio';

describe('同单位计数的比与比值模型', () => {
  it('保留红球数在前、蓝球数在后的顺序，并约分可约整数比', () => {
    expect(calculateRatio({ redCount: 6, blueCount: 4 })).toMatchObject({
      greatestCommonDivisor: 2,
      simplifiedRed: 3,
      simplifiedBlue: 2,
      quotient: 1.5,
      decimal: '1.5',
      decimalIsExact: true,
    });
  });

  it('支持零前项，并把 0:b 化为 0:1、比值为 0', () => {
    expect(calculateRatio({ redCount: 0, blueCount: 7 })).toMatchObject({
      greatestCommonDivisor: 7,
      simplifiedRed: 0,
      simplifiedBlue: 1,
      quotient: 0,
      decimal: '0',
      decimalIsExact: true,
    });
  });

  it('保留互质比，并对整除结果显示精确小数', () => {
    expect(calculateRatio({ redCount: 5, blueCount: 2 })).toMatchObject({
      greatestCommonDivisor: 1,
      simplifiedRed: 5,
      simplifiedBlue: 2,
      decimal: '2.5',
      decimalIsExact: true,
    });
  });

  it('对非有限小数保留近似值并标记为非精确', () => {
    expect(calculateRatio({ redCount: 1, blueCount: 3 })).toMatchObject({
      simplifiedRed: 1,
      simplifiedBlue: 3,
      quotient: 1 / 3,
      decimal: '0.333333',
      decimalIsExact: false,
    });
  });

  it.each([
    [{ redCount: 1, blueCount: 4 }, '0.25'],
    [{ redCount: 1, blueCount: 8 }, '0.125'],
    [{ redCount: 1, blueCount: 5 }, '0.2'],
    [{ redCount: 3, blueCount: 8 }, '0.375'],
    [{ redCount: 1, blueCount: 10 }, '0.1'],
    [{ redCount: 0, blueCount: 7 }, '0'],
  ] as const)('精确格式化关键终止小数 %#', (input, decimal) => {
    expect(calculateRatio(input)).toMatchObject({ decimal, decimalIsExact: true });
  });

  it('穷举 0..12 / 1..12，所有约分后分母只含 2、5 的比值都精确', () => {
    for (let redCount = 0; redCount <= 12; redCount += 1) {
      for (let blueCount = 1; blueCount <= 12; blueCount += 1) {
        const result = calculateRatio({ redCount, blueCount });
        let denominator = result.simplifiedBlue;
        while (denominator % 2 === 0) denominator /= 2;
        while (denominator % 5 === 0) denominator /= 5;
        if (denominator === 1) {
          expect(result.decimalIsExact).toBe(true);
          expect(Number(result.decimal)).toBe(redCount / blueCount);
        }
      }
    }
  });

  it.each([
    { redCount: -1, blueCount: 2 },
    { redCount: 13, blueCount: 2 },
    { redCount: 1.5, blueCount: 2 },
    { redCount: 1, blueCount: 0 },
    { redCount: 1, blueCount: 13 },
    { redCount: 1, blueCount: Number.NaN },
  ])('拒绝非法参数 %#', (input) => {
    expect(() => calculateRatio(input)).toThrow(RangeError);
  });
});
