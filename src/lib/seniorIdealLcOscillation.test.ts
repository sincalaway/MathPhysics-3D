import { describe, expect, it } from 'vitest';
import { seniorIdealLcOscillationState } from './seniorIdealLcOscillation';

const stateAt = (progress: number, inductanceH = 2, capacitanceF = 0.005, initialChargeC = 0.02) =>
  seniorIdealLcOscillationState(inductanceH, capacitanceF, initialChargeC, progress);

describe('理想 LC 振荡数值模型', () => {
  it('按 omega=1/sqrt(LC) 和 T=2pi sqrt(LC) 计算频率与周期', () => {
    const state = stateAt(0);
    expect(state.angularFrequencyRadPerS).toBe(10);
    expect(state.frequencyHz).toBeCloseTo(10 / (2 * Math.PI), 12);
    expect(state.periodS).toBeCloseTo(2 * Math.PI / 10, 12);
    expect(state.timeS).toBe(0);
  });

  it('在一个周期的五个基准相位点正确计算电荷与电流符号', () => {
    const initial = stateAt(0);
    const quarter = stateAt(0.25);
    const half = stateAt(0.5);
    const threeQuarter = stateAt(0.75);
    const full = stateAt(1);

    expect(initial).toMatchObject({ chargeC: 0.02, currentA: 0, chargeFraction: 1, currentFraction: 0 });
    expect(quarter.chargeC).toBe(0);
    expect(quarter.currentA).toBeCloseTo(-0.2, 12);
    expect(half.chargeC).toBe(-0.02);
    expect(half.currentA).toBe(0);
    expect(threeQuarter.chargeC).toBe(0);
    expect(threeQuarter.currentA).toBeCloseTo(0.2, 12);
    expect(full.chargeC).toBe(0.02);
    expect(full.currentA).toBe(0);
    expect(quarter.timeS).toBeCloseTo(initial.periodS / 4, 12);
    expect(full.timeS).toBeCloseTo(full.periodS, 12);
  });

  it('将初始电容能量在四分之一周期完整转给电感且半周期后电荷反号', () => {
    const initial = stateAt(0);
    const quarter = stateAt(0.25);
    const half = stateAt(0.5);
    expect(initial.initialEnergyJ).toBeCloseTo(0.04, 12);
    expect(initial.capacitorEnergyJ).toBeCloseTo(0.04, 12);
    expect(initial.inductorEnergyJ).toBe(0);
    expect(quarter.capacitorEnergyJ).toBe(0);
    expect(quarter.inductorEnergyJ).toBeCloseTo(0.04, 12);
    expect(half.capacitorEnergyJ).toBeCloseTo(0.04, 12);
    expect(half.inductorEnergyJ).toBe(0);
  });

  it('在多个相位点守恒总能量，且电容与电感功率之和为零', () => {
    for (let index = 0; index <= 32; index += 1) {
      const state = stateAt(index / 32);
      expect(state.capacitorEnergyJ + state.inductorEnergyJ).toBeCloseTo(state.initialEnergyJ, 12);
      expect(state.energyBalanceErrorJ).toBeCloseTo(0, 12);
      expect(state.powerBalanceErrorW).toBeCloseTo(0, 12);
      expect(state.capacitorEnergyFraction + state.inductorEnergyFraction).toBeCloseTo(1, 12);
    }
  });

  it('参数变化按LC乘积调整频率，电荷振幅按初始电荷变化', () => {
    const changed = stateAt(0.25, 4, 0.0025, 0.04);
    expect(changed.angularFrequencyRadPerS).toBe(10);
    expect(changed.periodS).toBeCloseTo(2 * Math.PI / 10, 12);
    expect(changed.currentAmplitudeA).toBeCloseTo(0.4, 12);
    expect(changed.initialEnergyJ).toBeCloseTo(0.32, 12);
    expect(changed.currentA).toBeCloseTo(-0.4, 12);
  });

  it.each([
    [0, 0.005, 0.02, 0],
    [2, 0, 0.02, 0],
    [2, 0.005, 0, 0],
    [2, 0.005, 0.02, -0.1],
    [2, 0.005, 0.02, 1.1],
    [Number.NaN, 0.005, 0.02, 0.5],
    [2, Number.POSITIVE_INFINITY, 0.02, 0.5],
  ])('拒绝非正、非有限参数或越界进度 %#', (inductanceH, capacitanceF, initialChargeC, progress) => {
    expect(() => seniorIdealLcOscillationState(inductanceH, capacitanceF, initialChargeC, progress)).toThrow(RangeError);
  });

  it('拒绝导致数值结果溢出的参数组合', () => {
    expect(() => seniorIdealLcOscillationState(Number.MIN_VALUE, Number.MIN_VALUE, 1, 0.5)).toThrow(RangeError);
  });
});
