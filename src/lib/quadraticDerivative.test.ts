import { describe, expect, it } from 'vitest';
import {
  quadraticSecantSlope,
  quadraticTangentSlope,
  quadraticTangentY,
  quadraticValue,
} from './quadraticDerivative';

describe('固定二次函数 f(x)=x² 的割线与切线模型', () => {
  it('计算函数值、割线斜率、切线斜率和切线函数值', () => {
    expect(quadraticValue(3)).toBe(9);
    expect(quadraticSecantSlope(2, 0.5)).toBe(4.5);
    expect(quadraticTangentSlope(2)).toBe(4);
    expect(quadraticTangentY(2, 3)).toBe(8);
  });

  it('割线斜率遵守 2a+h，并趋近 2a', () => {
    expect(quadraticSecantSlope(-1.5, 0.25)).toBeCloseTo(-2.75, 12);
    expect(quadraticSecantSlope(2, -0.000001)).toBeCloseTo(3.999999, 9);
    expect(quadraticSecantSlope(2, Number.EPSILON)).toBeCloseTo(4, 15);
    expect(quadraticSecantSlope(2, -Number.EPSILON)).toBeCloseTo(4, 15);
    expect(quadraticTangentSlope(2)).toBe(4);
  });

  it('拒绝零步长与所有非有限输入', () => {
    expect(() => quadraticSecantSlope(1, 0)).toThrow(RangeError);
    expect(() => quadraticSecantSlope(Number.NaN, 1)).toThrow(RangeError);
    expect(() => quadraticSecantSlope(1, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => quadraticValue(Number.NaN)).toThrow(RangeError);
    expect(() => quadraticTangentSlope(Number.NEGATIVE_INFINITY)).toThrow(RangeError);
    expect(() => quadraticTangentY(1, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});
