import { describe, expect, it } from 'vitest';
import { photoelectricState } from './physics.photoelectric';

describe('单色光单一金属光电效应模型', () => {
  it('默认参数给出约定的能量收支与阈值', () => {
    const state = photoelectricState(2.46, 400);
    expect(state.photonEnergyEv).toBeCloseTo(3.09960496, 6);
    expect(state.thresholdWavelengthNm).toBeCloseTo(504.0008065, 6);
    expect(state.maxKineticEnergyEv).toBeCloseTo(0.63960496, 6);
    expect(state.stoppingVoltageV).toBeCloseTo(0.63960496, 6);
    expect(state.emitted).toBe(true);
  });
  it('低于阈值不发射，Kmax 和截止电压为不适用', () => {
    const state = photoelectricState(2.46, 800);
    expect(state.emitted).toBe(false);
    expect(state.maxKineticEnergyEv).toBeNull();
    expect(state.stoppingVoltageV).toBeNull();
  });
  it('用未四舍五入的阈波长判断理想临界状态', () => {
    const threshold = photoelectricState(2.46, 400).thresholdWavelengthNm;
    const state = photoelectricState(2.46, threshold);
    expect(state.emitted).toBe(true);
    expect(state.atThreshold).toBe(true);
    expect(state.maxKineticEnergyEv).toBe(0);
    expect(state.stoppingVoltageV).toBe(0);
  });
});
