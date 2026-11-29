import { describe, expect, it } from 'vitest';
import { STATIC_FRICTION_GRAVITY_M_PER_S2, staticFrictionState } from './staticFriction';

describe('staticFrictionState', () => {
  it('静摩擦按平衡需要响应外力，而不是恒等于最大值', () => {
    const state = staticFrictionState(2, 0.5, 4, 1);
    expect(STATIC_FRICTION_GRAVITY_M_PER_S2).toBe(9.8);
    expect(state.normalForceN).toBeCloseTo(19.6);
    expect(state.maximumStaticFrictionN).toBeCloseTo(9.8);
    expect(state.staticFrictionMagnitudeN).toBe(4);
    expect(state.horizontalForceOnBlockN).toBe(-4);
    expect(state.status).toBe('resting');
    expect(state.staticFrictionDirectionLabel).toBe('向左');
  });

  it('反转水平外力时实际静摩擦方向反转，大小保持相等', () => {
    const right = staticFrictionState(3, 0.4, 8, 1);
    const left = staticFrictionState(3, 0.4, 8, -1);
    expect(right.staticFrictionMagnitudeN).toBe(8);
    expect(left.staticFrictionMagnitudeN).toBe(8);
    expect(right.horizontalForceOnBlockN).toBe(-left.horizontalForceOnBlockN!);
    expect(left.appliedForceDirectionLabel).toBe('向左');
    expect(left.staticFrictionDirectionLabel).toBe('向右');
  });

  it('外力恰好达到上限时标记临界状态并允许相等的静摩擦', () => {
    const state = staticFrictionState(2, 0.5, 9.8, 1);
    expect(state.maximumStaticFrictionN).toBeCloseTo(9.8);
    expect(state.staticFrictionMagnitudeN).toBe(9.8);
    expect(state.status).toBe('limiting');
    expect(state.statusLabel).toContain('临界状态');
  });

  it('外力超过上限时不伪造实际静摩擦值或起滑后运动', () => {
    const state = staticFrictionState(2, 0.5, 10, 1);
    expect(state.maximumStaticFrictionN).toBeCloseTo(9.8);
    expect(state.staticFrictionMagnitudeN).toBeNull();
    expect(state.horizontalForceOnBlockN).toBeNull();
    expect(state.status).toBe('exceeded');
    expect(state.statusLabel).toContain('不能保持静止');
  });

  it('零外力时实际静摩擦为零，零因数时正外力超过上限', () => {
    const noAppliedForce = staticFrictionState(2, 0.5, 0, -1);
    expect(noAppliedForce.staticFrictionMagnitudeN).toBe(0);
    expect(noAppliedForce.horizontalForceOnBlockN).toBe(0);
    expect(noAppliedForce.staticFrictionDirectionLabel).toBe('为零');
    expect(noAppliedForce.status).toBe('resting');

    const zeroLimit = staticFrictionState(2, 0, 1, 1);
    expect(zeroLimit.maximumStaticFrictionN).toBe(0);
    expect(zeroLimit.staticFrictionMagnitudeN).toBeNull();
    expect(zeroLimit.status).toBe('exceeded');
  });

  it.each([
    [0, 0.5, 4, 1],
    [-1, 0.5, 4, 1],
    [Number.NaN, 0.5, 4, 1],
    [2, -0.1, 4, 1],
    [2, Number.POSITIVE_INFINITY, 4, 1],
    [2, 0.5, -1, 1],
    [2, 0.5, Number.NaN, 1],
    [2, 0.5, 4, 0],
    [2, 0.5, 4, 2],
  ])('拒绝无效输入 %s、%s、%s、%s', (mass, coefficient, applied, direction) => {
    expect(() => staticFrictionState(mass, coefficient, applied, direction)).toThrow(RangeError);
  });

  it('拒绝有限输入导致的溢出', () => {
    expect(() => staticFrictionState(Number.MAX_VALUE, 1, 0, 1)).toThrow(RangeError);
    expect(() => staticFrictionState(1, Number.MAX_VALUE, 0, 1)).toThrow(RangeError);
  });
});
