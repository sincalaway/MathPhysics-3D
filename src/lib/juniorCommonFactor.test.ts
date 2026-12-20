import { describe, expect, it } from 'vitest';
import { computeJuniorCommonFactor, greatestCommonDivisor } from './juniorCommonFactor';

describe('提取公因式模型', () => {
  it('计算最大公约数、最低变量指数并保持乘回等式', () => {
    const result = computeJuniorCommonFactor(6, 9);
    expect(greatestCommonDivisor(6, 9)).toBe(3);
    expect(result.commonFactor).toBe('3x');
    expect(result.factoredExpression).toBe('3x(2 + 3x)');
    expect(result.expandedExpression).toBe('6x + 9x²');
  });

  it('覆盖互质、整除和边界正整数', () => {
    expect(computeJuniorCommonFactor(5, 7).factoredExpression).toBe('x(5 + 7x)');
    expect(computeJuniorCommonFactor(12, 4).factoredExpression).toBe('4x(3 + x)');
    expect(computeJuniorCommonFactor(1, 1).factoredExpression).toBe('x(1 + x)');
    expect(computeJuniorCommonFactor(12, 12).factoredExpression).toBe('12x(1 + x)');
  });

  it('拒绝零、负数、非整数和超出控件范围的系数', () => {
    for (const [a, b] of [[0, 9], [-2, 4], [1.5, 4], [13, 4], [1, 0]]) {
      expect(() => computeJuniorCommonFactor(a, b)).toThrow(RangeError);
    }
  });
});
