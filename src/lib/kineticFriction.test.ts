import { describe, expect, it } from 'vitest';
import { KINETIC_FRICTION_GRAVITY_M_PER_S2, kineticFrictionState } from './kineticFriction';

describe('kineticFrictionState', () => {
  it('按水平面模型由质量计算支持力并近似求动摩擦力', () => {
    const state = kineticFrictionState(2, 0.3, 1);
    expect(KINETIC_FRICTION_GRAVITY_M_PER_S2).toBe(9.8);
    expect(state.normalForceN).toBeCloseTo(19.6);
    expect(state.frictionMagnitudeN).toBeCloseTo(5.88);
    expect(state.horizontalForceOnBlockN).toBeCloseTo(-5.88);
    expect(state.slidingDirectionLabel).toBe('向右');
    expect(state.frictionDirectionLabel).toBe('向左');
  });

  it('反转相对滑动方向时摩擦力方向反转、大小不变', () => {
    const right = kineticFrictionState(3, 0.4, 1);
    const left = kineticFrictionState(3, 0.4, -1);
    expect(right.frictionMagnitudeN).toBeCloseTo(left.frictionMagnitudeN);
    expect(right.horizontalForceOnBlockN).toBeCloseTo(-left.horizontalForceOnBlockN);
    expect(left.slidingDirectionLabel).toBe('向左');
    expect(left.frictionDirectionLabel).toBe('向右');
  });

  it('允许零动摩擦因数并将摩擦力方向标为零', () => {
    const state = kineticFrictionState(2, 0, -1);
    expect(state.frictionMagnitudeN).toBe(0);
    expect(state.horizontalForceOnBlockN).toBe(0);
    expect(state.frictionDirectionLabel).toBe('为零');
  });

  it.each([
    [0, 0.3, 1],
    [-1, 0.3, 1],
    [Number.NaN, 0.3, 1],
    [2, -0.1, 1],
    [2, Number.POSITIVE_INFINITY, 1],
    [2, 0.3, 0],
    [2, 0.3, 2],
  ])('拒绝无效输入 %s、%s、%s', (mass, coefficient, direction) => {
    expect(() => kineticFrictionState(mass, coefficient, direction)).toThrow(RangeError);
  });

  it('拒绝有限输入导致的溢出', () => {
    expect(() => kineticFrictionState(Number.MAX_VALUE, 1, 1)).toThrow(RangeError);
    expect(() => kineticFrictionState(1, Number.MAX_VALUE, 1)).toThrow(RangeError);
  });
});
