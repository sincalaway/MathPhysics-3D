import { describe, expect, it } from 'vitest';
import { calculateRatioAllocation } from './ratioAllocation';

describe('按正整数比精确分配总量模型', () => {
  it('按 2:3 将总量 75 分为 30 和 45', () => {
    expect(calculateRatioAllocation({ total: 75, firstRatioPart: 2, secondRatioPart: 3 })).toEqual({
      total: 75,
      firstRatioPart: 2,
      secondRatioPart: 3,
      totalRatioParts: 5,
      oneRatioUnit: 15,
      firstShare: 30,
      secondShare: 45,
    });
  });

  it.each([
    [{ total: 84, firstRatioPart: 3, secondRatioPart: 4 }, 36, 48],
    [{ total: 90, firstRatioPart: 2, secondRatioPart: 1 }, 60, 30],
    [{ total: 0, firstRatioPart: 2, secondRatioPart: 3 }, 0, 0],
  ] as const)('计算可整分总量并保持比项顺序 %#', (input, firstShare, secondShare) => {
    expect(calculateRatioAllocation(input)).toMatchObject({
      firstShare,
      secondShare,
      total: firstShare + secondShare,
    });
    expect(firstShare * input.secondRatioPart).toBe(secondShare * input.firstRatioPart);
  });

  it('穷举小范围可整分组合，结果之和守恒且分配比值不变', () => {
    for (let firstRatioPart = 1; firstRatioPart <= 8; firstRatioPart += 1) {
      for (let secondRatioPart = 1; secondRatioPart <= 8; secondRatioPart += 1) {
        const totalRatioParts = firstRatioPart + secondRatioPart;
        for (let oneRatioUnit = 0; oneRatioUnit <= 12; oneRatioUnit += 1) {
          const total = totalRatioParts * oneRatioUnit;
          const result = calculateRatioAllocation({ total, firstRatioPart, secondRatioPart });
          expect(result.firstShare + result.secondShare).toBe(total);
          expect(result.firstShare * secondRatioPart).toBe(result.secondShare * firstRatioPart);
        }
      }
    }
  });

  it('不对不能整分的总量进行四舍五入或吞掉余数', () => {
    expect(() => calculateRatioAllocation({ total: 76, firstRatioPart: 2, secondRatioPart: 3 })).toThrow(RangeError);
  });

  it.each([
    { total: -1, firstRatioPart: 2, secondRatioPart: 3 },
    { total: 2.5, firstRatioPart: 1, secondRatioPart: 1 },
    { total: Number.NaN, firstRatioPart: 1, secondRatioPart: 1 },
    { total: Number.POSITIVE_INFINITY, firstRatioPart: 1, secondRatioPart: 1 },
    { total: Number.MAX_SAFE_INTEGER + 1, firstRatioPart: 1, secondRatioPart: 1 },
    { total: 10, firstRatioPart: 0, secondRatioPart: 2 },
    { total: 10, firstRatioPart: -1, secondRatioPart: 2 },
    { total: 10, firstRatioPart: 1.5, secondRatioPart: 2 },
    { total: 10, firstRatioPart: Number.MAX_SAFE_INTEGER, secondRatioPart: 1 },
    { total: 10, firstRatioPart: 1, secondRatioPart: Number.NaN },
  ])('拒绝非法总量或比项：%o', (input) => {
    expect(() => calculateRatioAllocation(input)).toThrow(RangeError);
  });
});
