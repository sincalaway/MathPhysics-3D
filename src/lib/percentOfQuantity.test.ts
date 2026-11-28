import { describe, expect, it } from 'vitest';
import { calculatePercentOfQuantity, formatQuantity } from './percentOfQuantity';

describe('求一个数量的百分之几计算', () => {
  it.each([
    [60, 30, 18],
    [80, 25, 20],
    [45, 0, 0],
    [45, 100, 45],
  ] as const)('按整体量×百分数计算 %#', (whole, percent, part) => {
    expect(calculatePercentOfQuantity(whole, percent)).toEqual({ whole, percent, decimalPercent: percent / 100, part });
  });
  it('不把动画十等分步长限制到数学计算', () => {
    expect(calculatePercentOfQuantity(80, 25).part).toBe(20);
    expect(calculatePercentOfQuantity(72, 12.5).part).toBe(9);
  });
  it('拒绝负整体量、非有限值和超出 0–100% 的百分率', () => {
    expect(() => calculatePercentOfQuantity(-1, 20)).toThrow(RangeError);
    expect(() => calculatePercentOfQuantity(Number.NaN, 20)).toThrow(RangeError);
    expect(() => calculatePercentOfQuantity(10, -1)).toThrow(RangeError);
    expect(() => calculatePercentOfQuantity(10, 101)).toThrow(RangeError);
    expect(() => calculatePercentOfQuantity(10, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
  it('格式化整数和有限小数读数', () => {
    expect(formatQuantity(18)).toBe('18');
    expect(formatQuantity(9.5)).toBe('9.5');
    expect(formatQuantity(1.25)).toBe('1.25');
  });
});
