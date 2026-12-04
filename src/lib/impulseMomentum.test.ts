import { describe, expect, it } from 'vitest';
import { impulseMomentumState } from './impulseMomentum';

describe('一维冲量与动量变化模型', () => {
  it('由平均合外力和作用时间得到冲量、动量变化与末速度', () => {
    const state = impulseMomentumState(2, -3, 10, 0.8);
    expect(state.impulseNs).toBeCloseTo(8, 12);
    expect(state.momentumBeforeKgMPerS).toBe(-6);
    expect(state.momentumChangeKgMPerS).toBeCloseTo(8, 12);
    expect(state.momentumAfterKgMPerS).toBeCloseTo(2, 12);
    expect(state.velocityAfterMPerS).toBeCloseTo(1, 12);
    expect(state.momentumAfterKgMPerS).toBeCloseTo(2 * state.velocityAfterMPerS, 12);
  });

  it('负向冲量可以使正向运动物体恰好停下', () => {
    const state = impulseMomentumState(3, 4, -6, 2);
    expect(state.impulseNs).toBe(-12);
    expect(state.momentumBeforeKgMPerS).toBe(12);
    expect(state.momentumAfterKgMPerS).toBe(0);
    expect(state.velocityAfterMPerS).toBe(0);
  });

  it('零平均合外力与零作用时间都不给出动量变化', () => {
    const zeroForce = impulseMomentumState(0.5, -4, 0, 3);
    expect(zeroForce.impulseNs).toBe(0);
    expect(zeroForce.velocityAfterMPerS).toBe(-4);

    const zeroDuration = impulseMomentumState(1, -2, 10, 0);
    expect(zeroDuration.impulseNs).toBe(0);
    expect(zeroDuration.momentumAfterKgMPerS).toBe(-2);
    expect(zeroDuration.velocityAfterMPerS).toBe(-2);
  });

  it('保留初速度和冲量的方向符号，即使两者同向', () => {
    const state = impulseMomentumState(0.5, -4, -2, 1);
    expect(state.impulseNs).toBe(-2);
    expect(state.momentumBeforeKgMPerS).toBe(-2);
    expect(state.momentumAfterKgMPerS).toBe(-4);
    expect(state.velocityAfterMPerS).toBe(-8);
  });

  it('拒绝非正质量、负时长、非有限输入以及非有限中间/最终结果', () => {
    expect(() => impulseMomentumState(0, 1, 1, 1)).toThrow(RangeError);
    expect(() => impulseMomentumState(-1, 1, 1, 1)).toThrow(RangeError);
    expect(() => impulseMomentumState(1, 1, 1, -0.1)).toThrow(RangeError);
    expect(() => impulseMomentumState(1, Number.NaN, 1, 1)).toThrow(RangeError);
    expect(() => impulseMomentumState(1, 1, Number.POSITIVE_INFINITY, 1)).toThrow(RangeError);
    expect(() => impulseMomentumState(1, 1, 1, Number.NEGATIVE_INFINITY)).toThrow(RangeError);
    expect(() => impulseMomentumState(1, 0, Number.MAX_VALUE, 2)).toThrow(RangeError);
    expect(() => impulseMomentumState(2, Number.MAX_VALUE, 0, 1)).toThrow(RangeError);
    expect(() => impulseMomentumState(Number.MAX_VALUE, 2, 0, 1)).toThrow(RangeError);
  });
});
