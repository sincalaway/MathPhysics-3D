import { describe, expect, it } from 'vitest';
import { calculatePercent } from './percent';

describe('百分数、分数与小数表示模型', () => {
  it('按契约返回数量、分母为 100 的分数、两位小数和百分号', () => {
    expect(calculatePercent(34)).toEqual({
      count: 34,
      fraction: '34/100',
      decimal: '0.34',
      percent: '34%',
    });
  });

  it.each([
    [0, '0/100', '0.00', '0%'],
    [1, '1/100', '0.01', '1%'],
    [9, '9/100', '0.09', '9%'],
    [90, '90/100', '0.90', '90%'],
    [99, '99/100', '0.99', '99%'],
    [100, '100/100', '1.00', '100%'],
  ] as const)('正确格式化边界和位值样例 %#', (count, fraction, decimal, percent) => {
    expect(calculatePercent(count)).toEqual({ count, fraction, decimal, percent });
  });

  it('穷举 0 到 100 的每一个整数，保持三种表示彼此一致且小数固定两位', () => {
    for (let count = 0; count <= 100; count += 1) {
      const result = calculatePercent(count);
      expect(result.count).toBe(count);
      expect(result.fraction).toBe(`${count}/100`);
      expect(result.percent).toBe(`${count}%`);
      expect(result.decimal).toMatch(/^\d+\.\d{2}$/);
      expect(Number(result.decimal)).toBeCloseTo(count / 100, 10);
    }
  });

  it.each([-1, 101, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    '拒绝超界、非整数和非有限输入 %#',
    (count) => {
      expect(() => calculatePercent(count)).toThrow(RangeError);
    },
  );
});
