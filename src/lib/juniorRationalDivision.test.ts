import { describe, expect, it } from 'vitest';
import { computeJuniorRationalDivision } from './juniorRationalDivision';

describe('初中有理数除法数值模型', () => {
  it('按 a÷b=a×(1/b) 计算正数，并保留倒数与商', () => {
    expect(computeJuniorRationalDivision(3, 2)).toEqual({
      a: 3,
      b: 2,
      status: 'valid',
      reciprocal: 0.5,
      quotient: 1.5,
      sign: 'positive',
    });
  });

  it('正确处理正负符号和分数/小数示例', () => {
    expect(computeJuniorRationalDivision(-2.5, 0.5)).toMatchObject({ quotient: -5, sign: 'negative' });
    expect(computeJuniorRationalDivision(1.5, -0.5)).toMatchObject({ reciprocal: -2, quotient: -3, sign: 'negative' });
    expect(computeJuniorRationalDivision(-0.5, -1.5)).toMatchObject({ sign: 'positive' });
    const repeating = computeJuniorRationalDivision(0.5, 1.5);
    expect(repeating.status).toBe('valid');
    if (repeating.status === 'valid') expect(repeating.quotient).toBeCloseTo(1 / 3, 15);
  });

  it('0 除以非零数为规范化的 0，包括除数为负数', () => {
    const negativeDivisor = computeJuniorRationalDivision(0, -3.5);
    expect(negativeDivisor).toEqual({
      a: 0,
      b: -3.5,
      status: 'valid',
      reciprocal: -2 / 7,
      quotient: 0,
      sign: 'zero',
    });
    const negativeZero = computeJuniorRationalDivision(-0, 2);
    expect(negativeZero.status).toBe('valid');
    if (negativeZero.status === 'valid') expect(Object.is(negativeZero.quotient, -0)).toBe(false);
  });

  it('除数为 0 返回明确的未定义状态且不暴露商', () => {
    const result = computeJuniorRationalDivision(2.5, 0);
    expect(result).toEqual({ a: 2.5, b: 0, status: 'undefined' });
    expect('quotient' in result).toBe(false);
    expect('reciprocal' in result).toBe(false);
  });

  it('把负零除数规范为 0 并同样标记未定义', () => {
    expect(computeJuniorRationalDivision(-3, -0)).toEqual({ a: -3, b: 0, status: 'undefined' });
  });

  it('支持交互约定的边界值并拒绝越界或非半步输入', () => {
    expect(computeJuniorRationalDivision(-5, 5)).toMatchObject({ a: -5, b: 5, quotient: -1 });
    expect(computeJuniorRationalDivision(5, -5)).toMatchObject({ a: 5, b: -5, quotient: -1 });
    expect(() => computeJuniorRationalDivision(5.25, 1)).toThrow(RangeError);
    expect(() => computeJuniorRationalDivision(1, 0.25)).toThrow(RangeError);
  });

  it('拒绝 NaN、无穷大等非有限输入', () => {
    expect(() => computeJuniorRationalDivision(Number.NaN, 1)).toThrow(RangeError);
    expect(() => computeJuniorRationalDivision(1, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => computeJuniorRationalDivision(Number.NEGATIVE_INFINITY, -1)).toThrow(RangeError);
  });

  it('商保持有限且数值精度符合倒数乘法规则', () => {
    const result = computeJuniorRationalDivision(2.5, 1.5);
    expect(result.status).toBe('valid');
    if (result.status === 'valid') {
      expect(result.quotient).toBe(result.a * (1 / result.b));
      expect(Number.isFinite(result.quotient)).toBe(true);
    }
  });
});
