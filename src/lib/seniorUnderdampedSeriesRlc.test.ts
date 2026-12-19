import { describe, expect, it } from 'vitest';
import { seniorUnderdampedSeriesRlcState } from './seniorUnderdampedSeriesRlc';

const defaults = { inductanceH: 0.01, capacitanceF: 0.0001, resistanceOhm: 2, initialChargeC: 0.005 };
const stateAt = (progress: number) =>
  seniorUnderdampedSeriesRlcState(defaults.inductanceH, defaults.capacitanceF, defaults.resistanceOhm, defaults.initialChargeC, progress);

const changedStateAt = (progress: number, values: typeof defaults) =>
  seniorUnderdampedSeriesRlcState(values.inductanceH, values.capacitanceF, values.resistanceOhm, values.initialChargeC, progress);

describe('欠阻尼串联 RLC 自由响应数值模型', () => {
  it('按 γ=R/(2L)、ωd=√(1/LC−γ²) 与 Td=2π/ωd 计算频率', () => {
    const state = stateAt(0);
    expect(state.dampingRatePerS).toBe(100);
    expect(state.undampedAngularFrequencyRadPerS).toBe(1000);
    expect(state.dampedAngularFrequencyRadPerS).toBeCloseTo(Math.sqrt(990000), 10);
    expect(state.dampedPeriodS).toBeCloseTo(2 * Math.PI / Math.sqrt(990000), 12);
    expect(state.dampedFrequencyHz).toBeCloseTo(Math.sqrt(990000) / (2 * Math.PI), 12);
    expect(state.dampingRatio).toBeCloseTo(0.1, 12);
    expect(state.timeS).toBe(0);
  });

  it('满足 q(0)=Q0、i(0)=0，并以电容初始能量开始', () => {
    const state = stateAt(0);
    expect(state.chargeC).toBe(defaults.initialChargeC);
    expect(state.currentA).toBe(0);
    expect(state.currentFraction).toBe(0);
    expect(state.initialEnergyJ).toBeCloseTo(0.125, 12);
    expect(state.capacitorEnergyJ).toBeCloseTo(0.125, 12);
    expect(state.inductorEnergyJ).toBe(0);
    expect(state.dissipatedEnergyJ).toBe(0);
  });

  it('初始四分之一阻尼周期时电荷、电流和能量均包含衰减因子', () => {
    const state = stateAt(0.05);
    expect(state.timeS).toBeCloseTo(state.dampedPeriodS / 4, 12);
    expect(state.phaseRad).toBeCloseTo(Math.PI / 2, 12);
    expect(state.chargeC).toBeCloseTo(0.00042913102655416595, 12);
    expect(state.currentA).toBeCloseTo(-4.291310265541656, 10);
    expect(state.capacitorEnergyJ).toBeCloseTo(0.0009207671897571614, 12);
    expect(state.inductorEnergyJ).toBeCloseTo(0.09207671897571601, 12);
    expect(state.dissipatedEnergyJ).toBeCloseTo(0.03200251383452683, 12);
  });

  it('跨五个阻尼周期能量不增，存储能与电阻累计耗散之和等于初始能量', () => {
    let previousStored = stateAt(0).storedEnergyJ;
    for (let index = 0; index <= 200; index += 1) {
      const state = stateAt(index / 200);
      expect(state.storedEnergyJ).toBeLessThanOrEqual(previousStored + 1e-12);
      expect(state.dissipatedEnergyJ).toBeGreaterThanOrEqual(0);
      expect(state.dissipatedEnergyJ).toBeLessThanOrEqual(state.initialEnergyJ);
      expect(state.energyBalanceErrorJ).toBeCloseTo(0, 12);
      expect(state.capacitorEnergyFraction + state.inductorEnergyFraction + state.dissipatedEnergyFraction).toBeCloseTo(1, 12);
      expect(state.powerBalanceErrorW).toBeCloseTo(0, 9);
      expect(state.resistorPowerW).toBeGreaterThanOrEqual(0);
      previousStored = state.storedEnergyJ;
    }
    const end = stateAt(1);
    expect(end.timeS).toBeCloseTo(5 * end.dampedPeriodS, 12);
    expect(end.storedEnergyFraction).toBeGreaterThan(0);
    expect(end.dissipatedEnergyFraction).toBeLessThan(1);
    expect(end.dissipatedEnergyFraction).toBeGreaterThan(0.99);
  });

  it('初始电荷线性缩放电荷与电流，能量按电荷平方缩放', () => {
    const baseline = stateAt(0.05);
    const doubled = changedStateAt(0.05, { ...defaults, initialChargeC: 0.01 });
    expect(doubled.chargeC).toBeCloseTo(2 * baseline.chargeC, 12);
    expect(doubled.currentA).toBeCloseTo(2 * baseline.currentA, 12);
    expect(doubled.initialEnergyJ).toBeCloseTo(4 * baseline.initialEnergyJ, 12);
    expect(doubled.dissipatedEnergyFraction).toBeCloseTo(baseline.dissipatedEnergyFraction, 12);
  });

  it('所有参数端点组合仍为严格欠阻尼响应', () => {
    for (const inductanceH of [0.01, 0.1]) {
      for (const capacitanceF of [0.00001, 0.0001]) {
        for (const resistanceOhm of [0.1, 5]) {
          const state = seniorUnderdampedSeriesRlcState(inductanceH, capacitanceF, resistanceOhm, 0.005, 0.5);
          expect(state.dampedAngularFrequencyRadPerS).toBeGreaterThan(0);
          expect(state.dampingRatio).toBeLessThan(1);
        }
      }
    }
  });

  it.each([
    [0, 0.0001, 2, 0.005, 0],
    [0.01, 0, 2, 0.005, 0],
    [0.01, 0.0001, 0, 0.005, 0],
    [0.01, 0.0001, 2, 0, 0],
    [0.01, 0.0001, 2, 0.005, -0.1],
    [0.01, 0.0001, 2, 0.005, 1.1],
    [Number.NaN, 0.0001, 2, 0.005, 0.5],
    [0.01, Number.POSITIVE_INFINITY, 2, 0.005, 0.5],
  ])('拒绝非正、非有限参数或越界进度 %#', (inductanceH, capacitanceF, resistanceOhm, initialChargeC, progress) => {
    expect(() => seniorUnderdampedSeriesRlcState(inductanceH, capacitanceF, resistanceOhm, initialChargeC, progress)).toThrow(RangeError);
  });

  it('拒绝临界/过阻尼以及数值不可表示的组合', () => {
    expect(() => seniorUnderdampedSeriesRlcState(0.01, 0.0001, 20, 0.005, 0.5)).toThrow(/strictly underdamped/);
    expect(() => seniorUnderdampedSeriesRlcState(0.01, 0.0001, 30, 0.005, 0.5)).toThrow(/strictly underdamped/);
    expect(() => seniorUnderdampedSeriesRlcState(Number.MIN_VALUE, Number.MIN_VALUE, 1, 1, 0.5)).toThrow(RangeError);
  });
});
