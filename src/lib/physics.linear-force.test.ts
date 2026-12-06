import { describe, expect, it } from 'vitest';
import { linearForceWorkState } from './physics';

describe('linearForceWorkState 专项边界', () => {
  it('F0=F1=0 时全程功为零且动能保持不变', () => {
    const state = linearForceWorkState(3, 2, 0, 0, 7, 1);
    expect(state.work).toBe(0);
    expect(state.kineticEnergy).toBe(state.initialKineticEnergy);
    expect(state.speed).toBe(2);
  });

  it('F0>F1 的中点积分非负，并满足 W=ΔK', () => {
    const state = linearForceWorkState(2, 1, 8, 2, 4, 0.5);
    expect(state.work).toBeCloseTo(13);
    expect(state.work).toBeGreaterThanOrEqual(0);
    expect(state.work).toBeCloseTo(state.kineticEnergy - state.initialKineticEnergy);
  });

  it('进度 0 和 1 分别给出起点零面积与完整梯形面积', () => {
    const start = linearForceWorkState(2, 1, 2, 6, 4, 0);
    const end = linearForceWorkState(2, 1, 2, 6, 4, 1);
    expect(start.displacement).toBe(0);
    expect(start.forceAtDisplacementN).toBe(2);
    expect(start.work).toBe(0);
    expect(end.displacement).toBe(4);
    expect(end.forceAtDisplacementN).toBe(6);
    expect(end.work).toBe(16);
    expect(end.work).toBeCloseTo(end.kineticEnergy - end.initialKineticEnergy);
  });
});
