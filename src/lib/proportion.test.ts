import { describe, expect, it } from 'vitest';
import { calculateFourthTermProportion } from './proportion';

describe('比例方程第四项未知模型', () => {
  it('用交叉积解出默认比例 3:5=6:10', () => {
    expect(calculateFourthTermProportion({ a: 3, b: 5, c: 6 })).toEqual({
      a: 3,
      b: 5,
      c: 6,
      innerProduct: 30,
      xNumerator: 10,
      xDenominator: 1,
      xValue: 10,
      xText: '10',
      decimalText: '10',
      decimalIsExact: true,
    });
  });

  it('约分保留精确分数；对无限小数另给近似读数', () => {
    expect(calculateFourthTermProportion({ a: 3, b: 2, c: 2 })).toMatchObject({
      innerProduct: 4,
      xNumerator: 4,
      xDenominator: 3,
      xValue: 4 / 3,
      xText: '4/3',
      decimalText: '1.333333',
      decimalIsExact: false,
    });
  });

  it('对分母只含 2 和 5 的有理数给出精确有限小数', () => {
    expect(calculateFourthTermProportion({ a: 8, b: 1, c: 1 })).toMatchObject({
      xNumerator: 1,
      xDenominator: 8,
      xText: '1/8',
      decimalText: '0.125',
      decimalIsExact: true,
    });
  });

  it('始终满足交叉积 a×x=b×c，且约分结果与原比例等价', () => {
    for (let a = 1; a <= 12; a += 1) {
      for (let b = 1; b <= 12; b += 1) {
        for (let c = 1; c <= 12; c += 1) {
          const result = calculateFourthTermProportion({ a, b, c });
          expect(a * result.xNumerator).toBe(result.innerProduct * result.xDenominator);
          expect(result.xValue).toBeCloseTo((b * c) / a, 12);
        }
      }
    }
  });

  it('接受参数边界 1..99，且中间乘积保持为安全整数', () => {
    expect(calculateFourthTermProportion({ a: 99, b: 99, c: 99 })).toMatchObject({
      innerProduct: 9801,
      xNumerator: 99,
      xDenominator: 1,
      xText: '99',
    });
  });

  it.each([
    { a: 0, b: 2, c: 3 },
    { a: 2, b: 0, c: 3 },
    { a: 2, b: 3, c: 0 },
    { a: -1, b: 2, c: 3 },
    { a: 100, b: 2, c: 3 },
    { a: 1.5, b: 2, c: 3 },
    { a: Number.NaN, b: 2, c: 3 },
    { a: 2, b: Number.POSITIVE_INFINITY, c: 3 },
  ])('拒绝零、负数、非整数、非有限值或超范围项 %#', (input) => {
    expect(() => calculateFourthTermProportion(input)).toThrow(RangeError);
  });
});
