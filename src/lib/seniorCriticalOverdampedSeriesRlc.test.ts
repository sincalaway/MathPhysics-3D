import { describe, expect, it } from 'vitest';
import { seniorCriticalOverdampedSeriesRlcState } from './seniorCriticalOverdampedSeriesRlc';

const defaults = { inductanceH: 0.01, capacitanceF: 0.0001, initialChargeC: 0.005 };
const stateAt = (dampingRatio: number, progress: number) =>
  seniorCriticalOverdampedSeriesRlcState(defaults.inductanceH, defaults.capacitanceF, dampingRatio, defaults.initialChargeC, progress);

describe('临界与过阻尼串联 RLC 自由响应数值模型', () => {
  it('临界参数满足特征频率、临界电阻和给定初始条件', () => {
    const state = stateAt(1, 0);
    expect(state.regime).toBe('critical');
    expect(state.undampedAngularFrequencyRadPerS).toBe(1000);
    expect(state.dampingRatePerS).toBe(1000);
    expect(state.resistanceOhm).toBeCloseTo(20, 14);
    expect(state.overdampedRatePerS).toBe(0);
    expect(state.slowDecayRatePerS).toBe(1000);
    expect(state.slowTimeConstantS).toBe(0.001);
    expect(state.chargeC).toBe(defaults.initialChargeC);
    expect(state.currentA).toBe(0);
    expect(state.initialEnergyJ).toBeCloseTo(0.125, 12);
    expect(state.capacitorEnergyJ).toBeCloseTo(0.125, 12);
    expect(state.inductorEnergyJ).toBe(0);
    expect(state.dissipatedEnergyJ).toBe(0);
  });

  it('临界解析解及其导数在一个时间常数处吻合', () => {
    const state = stateAt(1, 0.2);
    expect(state.timeS).toBeCloseTo(0.001, 12);
    expect(state.chargeC).toBeCloseTo(0.0036787944117144234, 14);
    expect(state.currentA).toBeCloseTo(-1.8393972058572117, 12);
    expect(state.capacitorEnergyJ).toBeCloseTo(0.06766764161830635, 13);
    expect(state.inductorEnergyJ).toBeCloseTo(0.016916910404576588, 13);
    expect(state.storedEnergyJ + state.dissipatedEnergyJ).toBeCloseTo(state.initialEnergyJ, 13);
  });

  it('过阻尼双实根解在慢时间常数处满足初值解与电荷、电流读数', () => {
    const state = stateAt(2, 0.2);
    expect(state.regime).toBe('overdamped');
    expect(state.overdampedRatePerS).toBeCloseTo(Math.sqrt(3) * 1000, 10);
    expect(state.slowDecayRatePerS).toBeCloseTo(267.9491924311227, 10);
    expect(state.resistanceOhm).toBe(40);
    expect(state.timeS).toBeCloseTo(state.slowTimeConstantS, 12);
    expect(state.chargeC).toBeCloseTo(0.0019816747293435162, 13);
    expect(state.currentA).toBeCloseTo(-0.5309869464259651, 12);
    expect(state.chargeC).toBeGreaterThan(0);
    expect(state.currentA).toBeLessThan(0);
  });

  it('参数滑块范围端点全为临界或过阻尼且输出有限', () => {
    for (const inductanceH of [0.005, 0.05]) {
      for (const capacitanceF of [0.00001, 0.0001]) {
        for (const dampingRatio of [1, 2, 3]) {
          const state = seniorCriticalOverdampedSeriesRlcState(inductanceH, capacitanceF, dampingRatio, 0.005, 0.5);
          expect(state.regime).toBe(dampingRatio === 1 ? 'critical' : 'overdamped');
          expect(state.resistanceOhm).toBeCloseTo(2 * dampingRatio * Math.sqrt(inductanceH / capacitanceF), 12);
          expect(Object.values(state).every((value) => typeof value !== 'number' || Number.isFinite(value))).toBe(true);
        }
      }
    }
  });

  it('临界与近临界过阻尼解在同一物理时刻连续，电荷始终递减且能量单调耗散', () => {
    const critical = stateAt(1, 0.5);
    const nearCriticalAtStart = stateAt(1.000000001, 0);
    const nearCritical = stateAt(1.000000001, critical.timeS / nearCriticalAtStart.timeWindowS);
    expect(nearCritical.chargeC).toBeCloseTo(critical.chargeC, 9);
    expect(nearCritical.currentA).toBeCloseTo(critical.currentA, 8);

    for (const dampingRatio of [1, 1.1, 2, 3]) {
      let previousCharge = stateAt(dampingRatio, 0).chargeC;
      let previousStored = stateAt(dampingRatio, 0).storedEnergyJ;
      for (let index = 0; index <= 100; index += 1) {
        const state = stateAt(dampingRatio, index / 100);
        expect(state.chargeC).toBeGreaterThanOrEqual(0);
        expect(state.chargeC).toBeLessThanOrEqual(previousCharge + 1e-12);
        expect(state.currentA).toBeLessThanOrEqual(1e-12);
        expect(state.storedEnergyJ).toBeLessThanOrEqual(previousStored + 1e-12);
        expect(state.dissipatedEnergyJ).toBeGreaterThanOrEqual(0);
        expect(state.dissipatedEnergyJ).toBeLessThanOrEqual(state.initialEnergyJ);
        expect(state.energyBalanceErrorJ).toBeCloseTo(0, 12);
        expect(state.powerBalanceErrorW).toBeCloseTo(0, 8);
        previousCharge = state.chargeC;
        previousStored = state.storedEnergyJ;
      }
      const end = stateAt(dampingRatio, 1);
      expect(end.timeS).toBeCloseTo(5 * end.slowTimeConstantS, 12);
      expect(end.storedEnergyJ).toBeGreaterThan(0);
      expect(end.dissipatedEnergyJ).toBeLessThan(end.initialEnergyJ);
    }
  });

  it('初始电荷缩放只线性改变电荷电流并以平方改变能量', () => {
    const baseline = stateAt(2, 0.5);
    const doubled = seniorCriticalOverdampedSeriesRlcState(0.01, 0.0001, 2, 0.01, 0.5);
    expect(doubled.chargeC).toBeCloseTo(2 * baseline.chargeC, 12);
    expect(doubled.currentA).toBeCloseTo(2 * baseline.currentA, 12);
    expect(doubled.initialEnergyJ).toBeCloseTo(4 * baseline.initialEnergyJ, 12);
    expect(doubled.dissipatedEnergyFraction).toBeCloseTo(baseline.dissipatedEnergyFraction, 12);
  });

  it.each([
    [0, 0.0001, 1, 0.005, 0],
    [0.01, 0, 1, 0.005, 0],
    [0.01, 0.0001, 0.99, 0.005, 0],
    [0.01, 0.0001, 3.01, 0.005, 0],
    [0.01, 0.0001, 1, 0, 0],
    [0.01, 0.0001, 1, 0.005, -0.1],
    [0.01, 0.0001, 1, 0.005, 1.1],
    [Number.NaN, 0.0001, 1, 0.005, 0.5],
    [0.01, Number.POSITIVE_INFINITY, 1, 0.005, 0.5],
  ])('拒绝非正/非有限参数、欠阻尼比、超范围阻尼比和越界进度 %#', (inductanceH, capacitanceF, dampingRatio, initialChargeC, progress) => {
    expect(() => seniorCriticalOverdampedSeriesRlcState(inductanceH, capacitanceF, dampingRatio, initialChargeC, progress)).toThrow(RangeError);
  });
});
