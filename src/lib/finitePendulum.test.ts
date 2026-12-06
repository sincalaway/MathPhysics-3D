import { describe, expect, it } from 'vitest';
import { completeEllipticK, finitePendulumPeriod, finitePendulumState } from './finitePendulum';

describe('有限振幅理想单摆模型', () => {
  it('用 AGM 计算 K(k)，并在 k=0 回到 π/2', () => {
    expect(completeEllipticK(0)).toBeCloseTo(Math.PI / 2, 14);
    expect(completeEllipticK(0.5)).toBeCloseTo(1.685750354812596, 12);
  });
  it('准确周期在零振幅为小角度极限，60°约为2.155秒', () => {
    const zero = finitePendulumState(1, 9.8, 0, 0);
    const sixty = finitePendulumState(1, 9.8, Math.PI / 3, 0);
    expect(zero.exactPeriodS).toBeCloseTo(zero.smallAnglePeriodS, 14);
    expect(sixty.exactPeriodS).toBeCloseTo(2.153972792, 7);
    expect(sixty.exactPeriodS).toBeGreaterThan(sixty.smallAnglePeriodS);
    expect(sixty.periodIncreaseRatio).toBeCloseTo(0.0732, 3);
  });
  it('按 √(L/g) 缩放，振幅只改变周期修正比例', () => {
    const a = finitePendulumPeriod(1, 9.8, Math.PI / 6);
    const b = finitePendulumPeriod(4, 9.8, Math.PI / 6);
    const c = finitePendulumPeriod(1, 4.9, Math.PI / 6);
    expect(b / a).toBeCloseTo(2, 12);
    expect(c / a).toBeCloseTo(Math.sqrt(2), 12);
  });
  it('数值积分动画保持几何长度并覆盖关键相位与零振幅边界', () => {
    for (const progress of [0, 0.25, 0.5, 0.75, 1]) {
      const state = finitePendulumState(1.2, 9.8, Math.PI / 3, progress);
      expect(state.xM ** 2 + state.yM ** 2).toBeCloseTo(1.2 ** 2, 10);
    }
    const rest = finitePendulumState(1, 9.8, 0, 0.5);
    expect(rest.angleRad).toBe(0); expect(rest.angularVelocityRadPerS).toBe(0); expect(rest.integrationSteps).toBe(0);
  });
  it('允许0和60°，拒绝越界、非法值及计算溢出', () => {
    expect(() => finitePendulumState(1, 9.8, Math.PI / 3, 1)).not.toThrow();
    for (const args of [[0,9.8,0,0], [1,0,0,0], [1,9.8,Math.PI/3+1e-6,0], [1,9.8,0,-.01], [1,9.8,0,1.01], [NaN,9.8,0,0]]) {
      expect(() => finitePendulumState(...args as [number, number, number, number])).toThrow(RangeError);
    }
  });
});
