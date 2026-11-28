import { describe, expect, it } from 'vitest';
import { calculatePercentChange, formatPercentChange } from './percentChange';

describe('百分比增加与减少模型', () => {
  it.each([[90, 60, '增加', 30, 50], [20, 100, '减少', 80, 80], [60, 60, '不变', 0, 0], [200, 20, '增加', 180, 900], [0, 100, '减少', 100, 100]] as const)('正确判断 %s→%s', (next, original, direction, change, rate) => {
    expect(calculatePercentChange(next, original)).toMatchObject({ next, original, direction, change, rate });
  });
  it.each([[0, 0], [10, -1], [-1, 10], [Number.NaN, 10], [10, Number.POSITIVE_INFINITY]])('拒绝非法输入 %s/%s', (next, original) => expect(() => calculatePercentChange(next, original)).toThrow(RangeError));
  it('只对舍入结果标记近似', () => { expect(formatPercentChange(900)).toBe('900%'); expect(formatPercentChange(12.5)).toBe('12.5%'); expect(formatPercentChange(1e308)).toBe('1e+308%'); expect(formatPercentChange(100 / 3)).toBe('≈33.33%'); });
});
