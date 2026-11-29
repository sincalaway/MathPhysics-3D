import { describe, expect, it } from 'vitest';
import { floatingEquilibriumState } from './floatingEquilibrium';

describe('漂浮与悬浮的静态平衡模型', () => {
  it('较低平均密度时按密度比求浸没比例，并使浮力等于物重', () => {
    const state = floatingEquilibriumState(1000, 600, 0.002);
    expect(state.kind).toBe('floating');
    expect(state.submergedFraction).toBe(0.6);
    expect(state.displacedVolumeM3).toBe(0.0012);
    expect(state.weightN).toBeCloseTo(11.76);
    expect(state.buoyantForceN).toBe(state.weightN);
    expect(state.netForceN).toBe(0);
  });

  it('等密度时报告完全浸没的中性浮力，而不判断稳定性', () => {
    const state = floatingEquilibriumState(1000, 1000, 0.0012);
    expect(state.kind).toBe('neutral');
    expect(state.submergedFraction).toBe(1);
    expect(state.displacedVolumeM3).toBe(0.0012);
    expect(state.buoyantForceN).toBe(state.weightN);
    expect(state.netForceN).toBe(0);
  });

  it('物体平均密度较大时不声称有自由漂浮平衡，只比较完全浸没时的受力', () => {
    const state = floatingEquilibriumState(800, 1200, 0.001);
    expect(state.kind).toBe('no-floating-equilibrium');
    expect(state.submergedFraction).toBe(1);
    expect(state.displacedVolumeM3).toBe(0.001);
    expect(state.buoyantForceN).toBeCloseTo(7.84);
    expect(state.weightN).toBeCloseTo(11.76);
    expect(state.netForceN).toBeCloseTo(-3.92);
  });

  it('密度固定时体积同比例放大浮力和物重，不改变浸没比例', () => {
    const base = floatingEquilibriumState(1000, 600, 0.001);
    const doubled = floatingEquilibriumState(1000, 600, 0.002);
    expect(doubled.submergedFraction).toBe(base.submergedFraction);
    expect(doubled.buoyantForceN).toBe(2 * base.buoyantForceN);
    expect(doubled.weightN).toBe(2 * base.weightN);
  });

  it('拒绝非正、非有限输入及力值计算溢出', () => {
    for (const args of [
      [0, 600, 0.002],
      [1000, -1, 0.002],
      [1000, 600, 0],
      [1000, 600, 0.002, 0],
      [Number.NaN, 600, 0.002],
      [1000, Number.POSITIVE_INFINITY, 0.002],
      [Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE],
    ]) {
      expect(() => floatingEquilibriumState(...args as [number, number, number, number?])).toThrow(RangeError);
    }
  });
});
