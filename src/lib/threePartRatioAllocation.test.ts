import { describe, expect, it } from 'vitest';
import { calculateThreePartRatioAllocation } from './threePartRatioAllocation';

describe('三部分按正整数比整分模型', () => {
  it('按 2:3:5 将 120 分成 24、36、60', () => {
    expect(calculateThreePartRatioAllocation({
      total: 120,
      firstRatioPart: 2,
      secondRatioPart: 3,
      thirdRatioPart: 5,
    })).toEqual({
      total: 120,
      firstRatioPart: 2,
      secondRatioPart: 3,
      thirdRatioPart: 5,
      totalRatioParts: 10,
      oneRatioUnit: 12,
      firstShare: 24,
      secondShare: 36,
      thirdShare: 60,
    });
  });

  it('支持另一组整除示例并按输入顺序返回三份', () => {
    const result = calculateThreePartRatioAllocation({
      total: 84,
      firstRatioPart: 1,
      secondRatioPart: 2,
      thirdRatioPart: 4,
    });
    expect([result.oneRatioUnit, result.firstShare, result.secondShare, result.thirdShare]).toEqual([12, 12, 24, 48]);
  });

  it('穷举正整数份数与非负整份数，保持总量守恒和三项比例', () => {
    for (let firstRatioPart = 1; firstRatioPart <= 5; firstRatioPart += 1) {
      for (let secondRatioPart = 1; secondRatioPart <= 5; secondRatioPart += 1) {
        for (let thirdRatioPart = 1; thirdRatioPart <= 5; thirdRatioPart += 1) {
          const totalRatioParts = firstRatioPart + secondRatioPart + thirdRatioPart;
          for (let oneRatioUnit = 0; oneRatioUnit <= 12; oneRatioUnit += 1) {
            const result = calculateThreePartRatioAllocation({
              total: totalRatioParts * oneRatioUnit,
              firstRatioPart,
              secondRatioPart,
              thirdRatioPart,
            });
            expect(result.firstShare + result.secondShare + result.thirdShare).toBe(result.total);
            expect(result.firstShare * secondRatioPart).toBe(result.secondShare * firstRatioPart);
            expect(result.firstShare * thirdRatioPart).toBe(result.thirdShare * firstRatioPart);
          }
        }
      }
    }
  });

  it('零总量返回三个零份额，但不对零比值作定义', () => {
    const result = calculateThreePartRatioAllocation({
      total: 0,
      firstRatioPart: 2,
      secondRatioPart: 3,
      thirdRatioPart: 5,
    });
    expect([result.firstShare, result.secondShare, result.thirdShare]).toEqual([0, 0, 0]);
  });

  it('总量不能被总份数整除时拒绝给出份额', () => {
    expect(() => calculateThreePartRatioAllocation({
      total: 121,
      firstRatioPart: 2,
      secondRatioPart: 3,
      thirdRatioPart: 5,
    })).toThrow(RangeError);
  });

  it.each([
    { total: -1, firstRatioPart: 1, secondRatioPart: 1, thirdRatioPart: 1 },
    { total: 1, firstRatioPart: 0, secondRatioPart: 1, thirdRatioPart: 1 },
    { total: 1, firstRatioPart: 1, secondRatioPart: -1, thirdRatioPart: 1 },
    { total: 1, firstRatioPart: 1, secondRatioPart: 1, thirdRatioPart: 0 },
    { total: 1.5, firstRatioPart: 1, secondRatioPart: 1, thirdRatioPart: 1 },
    { total: Number.MAX_SAFE_INTEGER + 1, firstRatioPart: 1, secondRatioPart: 1, thirdRatioPart: 1 },
    { total: 0, firstRatioPart: Number.MAX_SAFE_INTEGER, secondRatioPart: 1, thirdRatioPart: 1 },
  ])('拒绝非法安全整数、负总量或非正比项：$total / $firstRatioPart:$secondRatioPart:$thirdRatioPart', (input) => {
    expect(() => calculateThreePartRatioAllocation(input)).toThrow(RangeError);
  });
});
