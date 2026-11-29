import { describe, expect, it } from 'vitest';
import { objectBuoyancyState } from './objectBuoyancy';

describe('objectBuoyancyState', () => {
  it('液体密度较大时给出向上的初始趋势，并计算浮力、重力与净力', () => {
    const state = objectBuoyancyState(1000, 800, 0.002);
    expect(state.displacedVolumeM3).toBe(0.002);
    expect(state.buoyantForceN).toBeCloseTo(19.6);
    expect(state.weightN).toBeCloseTo(15.68);
    expect(state.netForceN).toBeCloseTo(3.92);
    expect(state.tendency).toBe('rising');
  });

  it('密度相等时浮力等于重力且初始加速度为零', () => {
    const state = objectBuoyancyState(1000, 1000, 0.002);
    expect(state.buoyantForceN).toBeCloseTo(19.6);
    expect(state.weightN).toBeCloseTo(19.6);
    expect(state.netForceN).toBe(0);
    expect(state.tendency).toBe('neutral');
  });

  it('物体密度较大时给出向下的初始趋势', () => {
    const state = objectBuoyancyState(800, 1000, 0.002);
    expect(state.buoyantForceN).toBeCloseTo(15.68);
    expect(state.weightN).toBeCloseTo(19.6);
    expect(state.netForceN).toBeCloseTo(-3.92);
    expect(state.tendency).toBe('sinking');
  });

  it.each([
    [0, 1000, 0.001, 9.8],
    [1000, 0, 0.001, 9.8],
    [1000, 1000, 0, 9.8],
    [1000, 1000, 0.001, 0],
    [-1, 1000, 0.001, 9.8],
    [1000, -1, 0.001, 9.8],
    [1000, 1000, -0.001, 9.8],
    [Number.NaN, 1000, 0.001, 9.8],
    [1000, Number.POSITIVE_INFINITY, 0.001, 9.8],
    [1000, 1000, Number.NEGATIVE_INFINITY, 9.8],
    [1000, 1000, 0.001, Number.NaN],
  ])('拒绝非正或非有限输入 %j', (...values) => {
    expect(() => objectBuoyancyState(...values)).toThrow(RangeError);
  });

  it('拒绝浮力或物重溢出及下溢到零的不可表示结果', () => {
    expect(() => objectBuoyancyState(Number.MAX_VALUE, 1, Number.MAX_VALUE)).toThrow(/有限数值范围/);
    expect(() => objectBuoyancyState(1e-300, 2e-300, 1e-300)).toThrow(/有限数值范围/);
  });
});
