import { describe, expect, it } from 'vitest';
import { seniorRcDischargingState } from './seniorRcDischarging';

const stateAt = (timeConstants: number, resistance = 1_000, capacitance = 0.001, initialVoltage = 10) =>
  seniorRcDischargingState(resistance, capacitance, initialVoltage, timeConstants / 5);

describe('理想 RC 电容放电状态模型', () => {
  it('t=0 保持初始电荷与能量，放电电流沿放电方向为正', () => {
    const state = stateAt(0);
    expect(state.timeConstantS).toBe(1);
    expect(state.timeS).toBe(0);
    expect(state.initialChargeC).toBeCloseTo(0.01, 12);
    expect(state.chargeC).toBeCloseTo(0.01, 12);
    expect(state.capacitorVoltageV).toBe(10);
    expect(state.dischargeCurrentA).toBeCloseTo(0.01, 12);
    expect(state.resistorVoltageV).toBeCloseTo(10, 12);
    expect(state.initialEnergyJ).toBeCloseTo(0.05, 12);
    expect(state.storedEnergyJ).toBeCloseTo(0.05, 12);
    expect(state.dissipatedEnergyJ).toBe(0);
    expect(state.resistorPowerW).toBeCloseTo(0.1, 12);
  });

  it('1τ 时电荷、电压和电流按 e⁻¹ 衰减，储能按 e⁻² 衰减', () => {
    const state = stateAt(1);
    expect(state.timeS).toBe(1);
    expect(state.chargeC).toBeCloseTo(0.01 * Math.exp(-1), 13);
    expect(state.capacitorVoltageV).toBeCloseTo(10 * Math.exp(-1), 13);
    expect(state.dischargeCurrentA).toBeCloseTo(0.01 * Math.exp(-1), 13);
    expect(state.resistorVoltageV).toBeCloseTo(state.capacitorVoltageV, 13);
    expect(state.storedEnergyJ).toBeCloseTo(0.05 * Math.exp(-2), 13);
    expect(state.dissipatedEnergyJ).toBeCloseTo(0.05 * (1 - Math.exp(-2)), 13);
    expect(state.resistorPowerW).toBeCloseTo(0.1 * Math.exp(-2), 13);
    expect(state.energyBalanceErrorJ).toBeCloseTo(0, 14);
    expect(state.powerBalanceErrorW).toBeCloseTo(0, 14);
  });

  it('5τ 保留非零尾项，且只约 99.9955% 的初始能量耗散', () => {
    const state = stateAt(5);
    expect(state.chargeC).toBeGreaterThan(0);
    expect(state.capacitorVoltageV).toBeGreaterThan(0);
    expect(state.dischargeCurrentA).toBeGreaterThan(0);
    expect(state.storedEnergyJ).toBeGreaterThan(0);
    expect(state.chargeFraction).toBeCloseTo(Math.exp(-5), 14);
    expect(state.storedEnergyJ / state.initialEnergyJ).toBeCloseTo(Math.exp(-10), 14);
    expect(state.dissipatedEnergyJ / state.initialEnergyJ).toBeCloseTo(1 - Math.exp(-10), 14);
  });

  it('R、C 和初始电压变化会联动时间、初始电荷、电流及能量', () => {
    const state = stateAt(1, 2_000, 0.002, 12);
    expect(state.timeConstantS).toBe(4);
    expect(state.timeS).toBe(4);
    expect(state.initialChargeC).toBeCloseTo(0.024, 12);
    expect(state.dischargeCurrentA).toBeCloseTo(0.006 * Math.exp(-1), 12);
    expect(state.capacitorVoltageV).toBeCloseTo(12 * Math.exp(-1), 12);
    expect(state.resistorVoltageV).toBeCloseTo(state.capacitorVoltageV, 12);
    expect(state.initialEnergyJ).toBeCloseTo(0.144, 12);
    expect(state.energyBalanceErrorJ).toBeCloseTo(0, 14);
  });

  it('整个有限动画区间满足单调性、能量守恒和非负耗散', () => {
    let previous = seniorRcDischargingState(1_000, 0.001, 10, 0);
    for (let step = 1; step <= 100; step += 1) {
      const state = seniorRcDischargingState(1_000, 0.001, 10, step / 100);
      expect(state.chargeC).toBeLessThan(previous.chargeC);
      expect(state.capacitorVoltageV).toBeLessThan(previous.capacitorVoltageV);
      expect(state.dischargeCurrentA).toBeLessThan(previous.dischargeCurrentA);
      expect(state.storedEnergyJ).toBeLessThan(previous.storedEnergyJ);
      expect(state.dissipatedEnergyJ).toBeGreaterThan(previous.dissipatedEnergyJ);
      expect(state.resistorPowerW).toBeGreaterThanOrEqual(0);
      expect(state.energyBalanceErrorJ).toBeCloseTo(0, 14);
      expect(state.powerBalanceErrorW).toBeCloseTo(0, 14);
      previous = state;
    }
  });

  it.each([
    [0, 0.001, 10, 0], [-1, 0.001, 10, 0], [Number.NaN, 0.001, 10, 0], [Number.POSITIVE_INFINITY, 0.001, 10, 0],
    [1_000, 0, 10, 0], [1_000, -0.001, 10, 0], [1_000, Number.NaN, 10, 0],
    [1_000, 0.001, 0, 0], [1_000, 0.001, -10, 0], [1_000, 0.001, Number.POSITIVE_INFINITY, 0],
    [1_000, 0.001, 10, -0.01], [1_000, 0.001, 10, 1.01], [1_000, 0.001, 10, Number.NaN],
  ])('拒绝非法参数或进度 %s, %s, %s, %s', (resistance, capacitance, voltage, progress) => {
    expect(() => seniorRcDischargingState(resistance, capacitance, voltage, progress)).toThrow(RangeError);
  });

  it('拒绝超出有限数值范围的乘积', () => {
    expect(() => seniorRcDischargingState(1e308, 1e308, 10, 0)).toThrow(RangeError);
    expect(() => seniorRcDischargingState(1, 1, 1e308, 0)).toThrow(RangeError);
  });
});
