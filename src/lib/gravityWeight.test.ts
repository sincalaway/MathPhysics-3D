import { describe, expect, it } from 'vitest';
import {
  EARTH_SURFACE_G_M_PER_S2,
  MOON_SURFACE_G_M_PER_S2,
  gravitationalWeightMagnitudeN,
  juniorGravityWeightComparison,
} from './gravityWeight';

describe('初中重力与质量模型（地球和月球表面）', () => {
  it('同一质量在地球和月球上质量不变、重力大小随当地 g 改变', () => {
    const comparison = juniorGravityWeightComparison(5);
    expect(comparison).toMatchObject({
      massKg: 5,
      earthGravityMPerS2: 9.8,
      moonGravityMPerS2: 1.62,
      earthWeightN: 49,
    });
    expect(comparison.moonWeightN).toBeCloseTo(8.1, 12);
  });

  it('重力大小与质量成正比，单位满足 kg·m/s²=N', () => {
    expect(gravitationalWeightMagnitudeN(2, EARTH_SURFACE_G_M_PER_S2)).toBe(19.6);
    expect(gravitationalWeightMagnitudeN(4, EARTH_SURFACE_G_M_PER_S2)).toBe(39.2);
    expect(gravitationalWeightMagnitudeN(5, MOON_SURFACE_G_M_PER_S2)).toBeCloseTo(8.1, 12);
  });

  it('允许零重力场的边界，但质量仍须为正', () => {
    expect(gravitationalWeightMagnitudeN(3, 0)).toBe(0);
    expect(() => gravitationalWeightMagnitudeN(0, EARTH_SURFACE_G_M_PER_S2)).toThrow(RangeError);
    expect(() => gravitationalWeightMagnitudeN(-1, EARTH_SURFACE_G_M_PER_S2)).toThrow(RangeError);
  });

  it('拒绝非有限质量或重力加速度、负重力加速度和溢出结果', () => {
    for (const value of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      expect(() => gravitationalWeightMagnitudeN(value, 9.8)).toThrow(RangeError);
      expect(() => gravitationalWeightMagnitudeN(1, value)).toThrow(RangeError);
    }
    expect(() => gravitationalWeightMagnitudeN(1, -0.1)).toThrow(RangeError);
    expect(() => gravitationalWeightMagnitudeN(Number.MAX_VALUE, 9.8)).toThrow(RangeError);
  });
});
