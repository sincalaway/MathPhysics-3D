import { describe, expect, it } from 'vitest';
import { seniorIdealRlDischargingState } from './seniorIdealRlDischarging';

describe('理想串联 RL 电路断电暂态模型', () => {
  it('t=0 保留连续初始电流与完整电感磁能，电阻和电感参考端电压符号相反', () => {
    const state = seniorIdealRlDischargingState(4, 2, 3, 0);
    expect(state.timeConstantS).toBe(0.5);
    expect(state.timeS).toBe(0);
    expect(state.currentA).toBe(3);
    expect(state.currentFraction).toBe(1);
    expect(state.resistorVoltageV).toBe(12);
    expect(state.inductorVoltageV).toBe(-12);
    expect(state.inducedEmfV).toBe(12);
    expect(state.initialEnergyJ).toBe(9);
    expect(state.inductorEnergyJ).toBe(9);
    expect(state.dissipatedEnergyJ).toBe(0);
  });

  it('一个时间常数后按指数衰减，感应电动势维持原电流且能量转为电阻热', () => {
    const state = seniorIdealRlDischargingState(4, 2, 3, 0.2);
    expect(state.timeS).toBe(0.5);
    expect(state.currentFraction).toBeCloseTo(Math.exp(-1), 12);
    expect(state.currentA).toBeCloseTo(1.1036383235, 9);
    expect(state.resistorVoltageV).toBeCloseTo(4.4145532941, 9);
    expect(state.inductorVoltageV).toBeCloseTo(-4.4145532941, 9);
    expect(state.inducedEmfV).toBeCloseTo(4.4145532941, 9);
    expect(state.energyFraction).toBeCloseTo(Math.exp(-2), 12);
    expect(state.inductorEnergyJ + state.dissipatedEnergyJ).toBeCloseTo(state.initialEnergyJ, 12);
    expect(state.inductorEnergyRateW).toBeCloseTo(-state.resistorPowerW, 12);
    expect(state.powerBalanceErrorW).toBeCloseTo(0, 12);
    expect(state.energyBalanceErrorJ).toBe(0);
  });

  it('5τ 保留非零电流和剩余磁能，并耗散约99.995%初始能量', () => {
    const state = seniorIdealRlDischargingState(4, 2, 3, 1);
    expect(state.timeS / state.timeConstantS).toBe(5);
    expect(state.currentFraction).toBeCloseTo(Math.exp(-5), 12);
    expect(state.currentFraction).toBeGreaterThan(0);
    expect(state.energyFraction).toBeCloseTo(Math.exp(-10), 12);
    expect(state.energyFraction).toBeGreaterThan(0);
    expect(state.dissipatedEnergyJ / state.initialEnergyJ).toBeCloseTo(1 - Math.exp(-10), 12);
  });

  it('改变R、L或初始电流后时间常数和初始储能正确', () => {
    const state = seniorIdealRlDischargingState(8, 3, 4, 0);
    expect(state.timeConstantS).toBe(0.375);
    expect(state.initialEnergyJ).toBe(24);
    expect(state.currentA).toBe(4);
  });

  it.each([
    [0, 2, 3, 0],
    [4, 0, 3, 0],
    [4, 2, 0, 0],
    [4, 2, 3, -0.01],
    [4, 2, 3, 1.01],
    [Number.NaN, 2, 3, 0.2],
    [4, Number.POSITIVE_INFINITY, 3, 0.2],
  ])('拒绝非正、非有限参数或超范围进度 %j', (resistance, inductance, current, progress) => {
    expect(() => seniorIdealRlDischargingState(resistance, inductance, current, progress)).toThrow(RangeError);
  });

  it('拒绝产生溢出的派生能量', () => {
    expect(() => seniorIdealRlDischargingState(1, Number.MAX_VALUE, Number.MAX_VALUE, 0)).toThrow(RangeError);
  });
});
