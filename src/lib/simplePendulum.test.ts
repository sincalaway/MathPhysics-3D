import { describe, expect, it } from 'vitest';
import { simplePendulumState } from './simplePendulum';

describe('理想小角度单摆模型', () => {
  it('覆盖关键相位并把角度转为弧度', () => {
    const at = (p: number) => simplePendulumState(1, 9.8, 10 * Math.PI / 180, p);
    expect(at(0).angleRad).toBeCloseTo(10 * Math.PI / 180);
    expect(at(0).angularVelocityRadPerS).toBe(0);
    expect(at(0.25).angleRad).toBeCloseTo(0);
    expect(at(0.25).angularVelocityRadPerS).toBeLessThan(0);
    expect(at(0.5).angleRad).toBeCloseTo(-10 * Math.PI / 180);
    expect(at(0.5).angularVelocityRadPerS).toBe(0);
    expect(at(0.75).angularVelocityRadPerS).toBeGreaterThan(0);
    expect(at(1).angleRad).toBeCloseTo(10 * Math.PI / 180);
  });
  it('按 L 和 g 的平方根缩放周期，且与振幅无关', () => {
    const one = simplePendulumState(1, 9.8, 0.1, 0);
    const four = simplePendulumState(4, 9.8, 0.1, 0);
    const halfG = simplePendulumState(1, 4.9, 0.1, 0);
    expect(four.periodS / one.periodS).toBeCloseTo(2);
    expect(halfG.periodS / one.periodS).toBeCloseTo(Math.sqrt(2));
    expect(simplePendulumState(1, 9.8, Math.PI / 12, 0).periodS).toBe(one.periodS);
  });
  it('模型时间、角加速度和几何长度在各相位一致', () => {
    for (const progress of [0, 0.125, 0.25, 0.5, 0.75, 1]) {
      const state = simplePendulumState(1.2, 9.8, Math.PI / 12, progress);
      expect(state.timeS).toBeCloseTo(progress * state.periodS, 12);
      expect(state.angularAccelerationRadPerS2).toBeCloseTo(-9.8 / 1.2 * state.angleRad, 12);
      expect(state.xM ** 2 + state.yM ** 2).toBeCloseTo(1.2 ** 2, 12);
    }
    const first = simplePendulumState(1, 9.8, 0.1, 0);
    const last = simplePendulumState(1, 9.8, 0.1, 1);
    expect(last.angleRad).toBeCloseTo(first.angleRad, 12);
    expect(last.angularVelocityRadPerS).toBe(first.angularVelocityRadPerS);
  });
  it('极小但可表示的非零量不被固定阈值抹除', () => {
    const state = simplePendulumState(1, 9.8, 1e-20, 0);
    expect(state.angleRad).toBe(1e-20);
    expect(state.xM).not.toBe(0);
    expect(state.angularAccelerationRadPerS2).not.toBe(0);
    expect(() => simplePendulumState(Number.MAX_VALUE, Number.MIN_VALUE, 0.1, 0)).toThrow(RangeError);
  });
  it('允许 0 和 15° 边界，拒绝越界及非法值', () => {
    expect(simplePendulumState(1, 9.8, 0, 0).xM).toBe(0);
    expect(simplePendulumState(1, 9.8, Math.PI / 12, 0).angleRad).toBeCloseTo(Math.PI / 12);
    for (const args of [[0,9.8,0,0], [1,0,0,0], [1,9.8,Math.PI/12+1e-6,0], [1,9.8,0,-.01], [1,9.8,0,1.01], [NaN,9.8,0,0]]) {
      expect(() => simplePendulumState(...args as [number, number, number, number])).toThrow(RangeError);
    }
  });
});
