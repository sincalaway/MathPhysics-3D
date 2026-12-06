import { describe, expect, it } from 'vitest';
import { magneticWireForceState } from './magneticWireForce';

describe('匀强磁场中直导线安培力', () => {
  it('按 F=IℓB sinθ 计算默认垂直出屏力', () => {
    const state = magneticWireForceState(2, 0.5, 0.4, 90);
    expect(state.forceMagnitudeN).toBeCloseTo(0.4, 12);
    expect(state.forceZ_N).toBeCloseTo(0.4, 12);
    expect(state.actualAngleDeg).toBe(90);
    expect(state.forceDirection).toBe('out-of-screen');
  });
  it('固定磁场几何角，反向电流得到 180°−α 的实际夹角且力翻转', () => {
    const forward = magneticWireForceState(1, 2, 3, 30, 1);
    const reversed = magneticWireForceState(1, 2, 3, 30, -1);
    expect(forward.actualAngleDeg).toBe(30);
    expect(reversed.actualAngleDeg).toBe(150);
    expect(reversed.forceMagnitudeN).toBeCloseTo(forward.forceMagnitudeN, 12);
    expect(reversed.forceZ_N).toBeCloseTo(-forward.forceZ_N, 12);
    expect(reversed.forceDirection).toBe('into-screen');
  });
  it('精确处理平行、反平行，且不把合法极小非零力清零', () => {
    for (const angle of [0, 180]) {
      const state = magneticWireForceState(2, 0.5, 0.4, angle);
      expect(state.forceMagnitudeN).toBe(0);
      expect(state.forceZ_N).toBe(0);
      expect(state.forceDirection).toBe('none');
    }
    const tiny = magneticWireForceState(Number.MIN_VALUE, 1, 1, 90);
    expect(tiny.forceZ_N).toBe(Number.MIN_VALUE);
    expect(tiny.forceDirection).toBe('out-of-screen');
  });
  it('零场和零流没有方向', () => {
    for (const [current, field] of [[0, 1], [1, 0]] as const) {
      const state = magneticWireForceState(current, 0.5, field, 90);
      expect(state.forceMagnitudeN).toBe(0);
      expect(state.forceDirection).toBe('none');
      expect(state.actualAngleDeg).toBeNull();
      expect(state.actualAngleRad).toBeNull();
    }
  });
  it('拒绝越界、负值、非有限输入', () => {
    for (const [current, length, field, angle, direction] of [[-1, 1, 1, 90], [1, 0, 1, 90], [1, 1, -1, 90], [1, 1, 1, -1], [1, 1, 1, 181], [1, 1, 1, 90, 0], [Number.NaN, 1, 1, 90]] as const) {
      expect(() => magneticWireForceState(current, length, field, angle, direction as 1 | -1)).toThrow(RangeError);
    }
  });
});
