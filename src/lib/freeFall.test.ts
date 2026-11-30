import { describe, expect, it } from 'vitest';
import { freeFallFromRest } from './freeFall';

describe('初中自由落体模型', () => {
  it('从静止开始按 h=1/2gt²、v=gt 计算下落距离和末速度', () => {
    expect(freeFallFromRest(2)).toEqual({ timeS: 2, distanceFallenM: 19.6, speedMPerS: 19.6 });
  });

  it('零时刻的位移和速度为零，并支持显式重力加速度', () => {
    expect(freeFallFromRest(0)).toEqual({ timeS: 0, distanceFallenM: 0, speedMPerS: 0 });
    expect(freeFallFromRest(1.5, 10)).toEqual({ timeS: 1.5, distanceFallenM: 11.25, speedMPerS: 15 });
  });

  it('保留模型计算精度，不在纯计算函数中提前舍入', () => {
    const result = freeFallFromRest(0.1);
    expect(result.timeS).toBe(0.1);
    expect(result.distanceFallenM).toBeCloseTo(0.049, 12);
    expect(result.speedMPerS).toBeCloseTo(0.98, 12);
  });

  it('拒绝负数、非有限输入、非正重力加速度及溢出结果', () => {
    expect(() => freeFallFromRest(-1)).toThrow(RangeError);
    expect(() => freeFallFromRest(Number.NaN)).toThrow(RangeError);
    expect(() => freeFallFromRest(Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => freeFallFromRest(1, 0)).toThrow(RangeError);
    expect(() => freeFallFromRest(1, -9.8)).toThrow(RangeError);
    expect(() => freeFallFromRest(1, Number.NaN)).toThrow(RangeError);
    expect(() => freeFallFromRest(1, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => freeFallFromRest(Number.MAX_VALUE)).toThrow(RangeError);
  });
});
