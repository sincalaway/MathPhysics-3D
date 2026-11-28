import { describe, expect, it } from 'vitest';
import { calculatePercentRate, formatPercentRate, formatRateFraction } from './percentRate';

describe('一个数是另一个数百分之几的计算', () => {
  it.each([
    [30, 60, 0.5, 50],
    [80, 50, 1.6, 160],
    [0, 70, 0, 0],
  ] as const)('计算比较量相对基准量的百分率 %#', (compared, reference, ratio, percent) => {
    expect(calculatePercentRate(compared, reference)).toEqual({ compared, reference, ratio, percent });
  });

  it('保留精确分数，并把循环百分数标成近似值', () => {
    const result = calculatePercentRate(40, 60);
    expect(result.ratio).toBe(2 / 3);
    expect(result.percent).toBeCloseTo(200 / 3, 12);
    expect(formatRateFraction(40, 60)).toBe('2/3');
    expect(formatPercentRate(result.percent)).toBe('≈66.67%');
    expect(formatPercentRate(50)).toBe('50%');
    expect(formatPercentRate(160)).toBe('160%');
    expect(formatRateFraction(0, 70)).toBe('0/1');
  });

  it('拒绝负比较量、零或负基准量及非有限输入', () => {
    expect(() => calculatePercentRate(-1, 10)).toThrow(RangeError);
    expect(() => calculatePercentRate(1, 0)).toThrow(RangeError);
    expect(() => calculatePercentRate(1, -1)).toThrow(RangeError);
    expect(() => calculatePercentRate(Number.NaN, 10)).toThrow(RangeError);
    expect(() => calculatePercentRate(1, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => calculatePercentRate(Number.MAX_VALUE, Number.MIN_VALUE)).toThrow(RangeError);
    expect(() => formatPercentRate(Number.NaN)).toThrow(RangeError);
    expect(() => formatRateFraction(1, 0)).toThrow(RangeError);
  });
});
