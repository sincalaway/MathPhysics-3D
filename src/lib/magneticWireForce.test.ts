import { describe, expect, it } from 'vitest';
import { magneticWireForceState } from './magneticWireForce';

describe('匀强磁场中直导线安培力', () => {
  it('按 F=IℓB sinθ 计算默认垂直出屏力', () => {
    const state = magneticWireForceState(2, 0.5, 0.4, 90);
    expect(state.forceMagnitudeN).toBeCloseTo(0.4, 12);
    expect(state.forceZ_N).toBeCloseTo(0.4, 12);
    expect(state.forceDirection).toBe('out-of-screen');
  });
  it('平行、反平行和零场严格为零力且没有虚构方向', () => {
    for (const [current, length, field, angle] of [[2, 0.5, 0.4, 0], [2, 0.5, 0.4, 180], [2, 0.5, 0, 90]] as const) {
      const state = magneticWireForceState(current, length, field, angle);
      expect(state.forceMagnitudeN).toBe(0);
      expect(state.forceZ_N).toBe(0);
      expect(state.forceDirection).toBe('none');
    }
  });
  it('电流反向按右手叉积翻转力方向而不改变大小', () => {
    const forward = magneticWireForceState(1, 2, 3, 60, 1);
    const reversed = magneticWireForceState(1, 2, 3, 60, -1);
    expect(reversed.forceMagnitudeN).toBeCloseTo(forward.forceMagnitudeN, 12);
    expect(reversed.forceZ_N).toBeCloseTo(-forward.forceZ_N, 12);
    expect(reversed.forceDirection).toBe('into-screen');
  });
  it('拒绝越界、负值、非有限输入', () => {
    for (const [current, length, field, angle, direction] of [[-1, 1, 1, 90], [1, 0, 1, 90], [1, 1, -1, 90], [1, 1, 1, -1], [1, 1, 1, 181], [1, 1, 1, 90, 0], [Number.NaN, 1, 1, 90]] as const) {
      expect(() => magneticWireForceState(current, length, field, angle, direction as 1 | -1)).toThrow(RangeError);
    }
  });
});
