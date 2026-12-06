import { describe, expect, it } from 'vitest';
import { forceRatioFromChanges, universalGravitationState, UNIVERSAL_GRAVITATIONAL_CONSTANT } from './physics.universal-gravitation';

describe('universalGravitationState', () => {
  it('按 Gm₁m₂/r² 计算正引力且两物体受力等大', () => {
    const state = universalGravitationState(5, 10, 2);
    expect(UNIVERSAL_GRAVITATIONAL_CONSTANT).toBe(6.67430e-11);
    expect(state.forceN).toBeCloseTo(8.342875e-10, 20);
    expect(state.forceOn1N).toBe(state.forceOn2N);
    expect(state.forceN).toBeGreaterThan(0);
  });
  it('支持微小正值和平方反比比例', () => {
    expect(universalGravitationState(1, 1, 1).forceN).toBe(6.6743e-11);
    expect(forceRatioFromChanges(2, 3, 2)).toBeCloseTo(1.5);
    expect(forceRatioFromChanges(1, 1, 10)).toBeCloseTo(0.01);
  });
  it.each([[0, 1, 1], [1, 0, 1], [1, 1, 0], [-1, 1, 1], [NaN, 1, 1], [1, Infinity, 1]])('拒绝非法输入 %s、%s、%s', (...args: number[]) => {
    expect(() => universalGravitationState(...args as [number, number, number])).toThrow(RangeError);
  });
  it('拒绝溢出中间结果', () => expect(() => universalGravitationState(Number.MAX_VALUE, Number.MAX_VALUE, Number.MIN_VALUE)).toThrow(RangeError));
  it('拒绝非法比例', () => expect(() => forceRatioFromChanges(1, 0, 1)).toThrow(RangeError));
});
