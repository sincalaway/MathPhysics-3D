import { describe, expect, it } from 'vitest';
import { computeJuniorMonomialMultiplyPolynomial } from './juniorMonomialMultiplyPolynomial';

describe('单项式乘多项式模型', () => {
  it('计算默认示例并保持展开恒等式', () => {
    const result = computeJuniorMonomialMultiplyPolynomial(3, 2, 3);
    expect(result.firstProduct).toBe(6);
    expect(result.secondProduct).toBe(9);
    expect(result.expandedExpression).toBe('6x + 9x²');
    expect(result.inputExpression).toBe('3x(2 + 3x)');
  });
  it('覆盖所有 1 和 6 边界以及系数为 1 的省略', () => {
    expect(computeJuniorMonomialMultiplyPolynomial(1, 1, 1).expandedExpression).toBe('x + x²');
    expect(computeJuniorMonomialMultiplyPolynomial(6, 6, 6).expandedExpression).toBe('36x + 36x²');
  });
  it('拒绝零、负数、非整数和越界输入', () => {
    for (const values of [[0, 2, 3], [-1, 2, 3], [1.5, 2, 3], [7, 2, 3], [3, 0, 3], [3, 2, 7]] as [number, number, number][]) {
      expect(() => computeJuniorMonomialMultiplyPolynomial(...values)).toThrow(RangeError);
    }
  });
});
