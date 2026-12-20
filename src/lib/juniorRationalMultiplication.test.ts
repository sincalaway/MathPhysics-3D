import { describe, expect, it } from 'vitest';
import { computeJuniorRationalMultiplication } from './juniorRationalMultiplication';

describe('初中有理数乘法符号法则模型', () => {
  it('两个正因数同号，乘积为正且绝对值相乘', () => {
    expect(computeJuniorRationalMultiplication(2, 3)).toEqual({
      a: 2, b: 3, product: 6, magnitude: 6, sign: 'positive', signRule: 'same-sign',
    });
  });

  it('两个负因数同号，乘积仍为正', () => {
    expect(computeJuniorRationalMultiplication(-2, -3)).toEqual({
      a: -2, b: -3, product: 6, magnitude: 6, sign: 'positive', signRule: 'same-sign',
    });
  });

  it('正因数乘负因数得到负积', () => {
    expect(computeJuniorRationalMultiplication(2, -3)).toMatchObject({ product: -6, magnitude: 6, sign: 'negative', signRule: 'different-sign' });
  });

  it('负因数乘正因数也得到负积', () => {
    expect(computeJuniorRationalMultiplication(-2, 3)).toMatchObject({ product: -6, magnitude: 6, sign: 'negative', signRule: 'different-sign' });
  });

  it('有限半整数示例得到精确的四分之一刻度乘积', () => {
    expect(computeJuniorRationalMultiplication(1.5, -2)).toMatchObject({ product: -3, magnitude: 3, sign: 'negative' });
    expect(computeJuniorRationalMultiplication(0.5, -1.5).product).toBe(-0.75);
  });

  it('任一因数为正零、负零或普通零时，乘积规范为零', () => {
    expect(computeJuniorRationalMultiplication(0, -3)).toMatchObject({ product: 0, magnitude: 0, sign: 'zero', signRule: 'zero-factor' });
    expect(computeJuniorRationalMultiplication(-0, 3)).toMatchObject({ a: 0, product: 0, sign: 'zero', signRule: 'zero-factor' });
    expect(computeJuniorRationalMultiplication(2, 0).product).toBe(0);
  });

  it('拒绝非有限输入、溢出和非零因数乘积下溢', () => {
    expect(() => computeJuniorRationalMultiplication(Number.NaN, 1)).toThrow(RangeError);
    expect(() => computeJuniorRationalMultiplication(1, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => computeJuniorRationalMultiplication(Number.MAX_VALUE, 2)).toThrow(RangeError);
    expect(() => computeJuniorRationalMultiplication(Number.MIN_VALUE, 0.5)).toThrow(RangeError);
  });
});
