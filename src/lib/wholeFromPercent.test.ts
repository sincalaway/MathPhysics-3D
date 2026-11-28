import { describe, expect, it } from 'vitest';
import { calculateWholeFromPercent, formatWholeQuantity } from './wholeFromPercent';

describe('calculateWholeFromPercent', () => {
  it('计算默认示例和可整除结果', () => {
    expect(calculateWholeFromPercent(30, 50)).toEqual({ part: 30, percent: 50, decimalPercent: 0.5, whole: 60 });
    expect(calculateWholeFromPercent(100, 10).whole).toBe(1000);
    expect(calculateWholeFromPercent(10, 200).whole).toBe(5);
    expect(calculateWholeFromPercent(30, 60).whole).toBe(50);
  });

  it('允许超过100%的比较量，并正确处理循环小数', () => {
    expect(calculateWholeFromPercent(10, 30).whole).toBeCloseTo(33.3333333333, 10);
    expect(calculateWholeFromPercent(10, 150).whole).toBeCloseTo(6.6666666667, 10);
    expect(formatWholeQuantity(10 / 0.3)).toBe('≈33.33');
    expect(formatWholeQuantity(60)).toBe('60');
    expect(formatWholeQuantity(calculateWholeFromPercent(10, 160).whole)).toBe('6.25');
    expect(formatWholeQuantity(5.5)).toBe('5.5');
  });

  it.each([
    [0, 50], [-1, 50], [30, 0], [30, -10], [Number.NaN, 50], [30, Number.POSITIVE_INFINITY],
  ])('拒绝无效输入 %s/%s', (part, percent) => {
    expect(() => calculateWholeFromPercent(part, percent)).toThrow(RangeError);
  });

  it('拒绝除法溢出与下溢，不能假称为有效结果', () => {
    expect(() => calculateWholeFromPercent(Number.MAX_VALUE, Number.MIN_VALUE)).toThrow(RangeError);
    expect(() => calculateWholeFromPercent(Number.MIN_VALUE, Number.MAX_VALUE)).toThrow(RangeError);
    expect(() => formatWholeQuantity(Number.NaN)).toThrow(RangeError);
  });
});
