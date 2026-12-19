import { describe, expect, it } from 'vitest';
import { seniorIdealRlEnergizingState } from './seniorIdealRlEnergizing';

describe('理想串联 RL 通电暂态模型', () => {
  it('接通瞬间电流为零，电源电压全部落在电感上', () => {
    const state = seniorIdealRlEnergizingState(4, 2, 12, 0);
    expect(state.timeConstantS).toBe(0.5);
    expect(state.timeS).toBe(0);
    expect(state.currentA).toBe(0);
    expect(state.resistorVoltageV).toBe(0);
    expect(state.inductorVoltageV).toBe(12);
    expect(state.inducedEmfV).toBe(-12);
    expect(state.inductorEnergyJ).toBe(0);
    expect(state.powerBalanceErrorW).toBe(0);
  });

  it('在 1τ 时满足电流指数式、KVL 与电感储能公式', () => {
    const state = seniorIdealRlEnergizingState(4, 2, 12, 0.2);
    const expectedCurrent = 3 * (1 - Math.exp(-1));
    expect(state.timeS).toBe(0.5);
    expect(state.currentA).toBeCloseTo(expectedCurrent, 12);
    expect(state.currentFraction).toBeCloseTo(1 - Math.exp(-1), 12);
    expect(state.resistorVoltageV).toBeCloseTo(12 * (1 - Math.exp(-1)), 12);
    expect(state.inductorVoltageV).toBeCloseTo(12 * Math.exp(-1), 12);
    expect(state.inducedEmfV).toBeCloseTo(-state.inductorVoltageV, 12);
    expect(state.resistorVoltageV + state.inductorVoltageV).toBeCloseTo(12, 12);
    expect(state.inductorEnergyJ).toBeCloseTo(0.5 * 2 * expectedCurrent ** 2, 12);
    expect(state.energyFraction).toBeCloseTo((1 - Math.exp(-1)) ** 2, 12);
    expect(state.powerBalanceErrorW).toBeCloseTo(0, 12);
  });

  it('在 5τ 电流约达稳态的 99.326%，储能仍渐近而非精确到达终值', () => {
    const state = seniorIdealRlEnergizingState(4, 2, 12, 1);
    expect(state.timeS).toBe(2.5);
    expect(state.currentFraction).toBeCloseTo(1 - Math.exp(-5), 12);
    expect(state.currentFraction).toBeCloseTo(0.993262053, 8);
    expect(state.currentA).toBeCloseTo(2.979786159, 8);
    expect(state.inductorVoltageV).toBeCloseTo(0.080855364, 8);
    expect(state.inductorEnergyJ).toBeLessThan(state.steadyStateEnergyJ);
    expect(state.energyFraction).toBeCloseTo((1 - Math.exp(-5)) ** 2, 12);
    expect(state.powerBalanceErrorW).toBeCloseTo(0, 12);
  });

  it('改变 R 或 L 会改变时间常数和物理时间，同一进度仍对应同一 τ 倍数', () => {
    const state = seniorIdealRlEnergizingState(8, 2, 12, 0.2);
    expect(state.timeConstantS).toBe(0.25);
    expect(state.timeS).toBe(0.25);
    expect(state.currentFraction).toBeCloseTo(1 - Math.exp(-1), 12);
    expect(state.currentA).toBeCloseTo(1.5 * (1 - Math.exp(-1)), 12);
  });

  it('输入功率等于电阻耗散率与电感储能变化率之和', () => {
    const state = seniorIdealRlEnergizingState(4, 2, 12, 0.5);
    expect(state.sourcePowerW).toBeCloseTo(state.resistorPowerW + state.inductorEnergyRateW, 12);
    expect(state.powerBalanceErrorW).toBeCloseTo(0, 12);
  });

  it.each([
    [0, 2, 12, 0],
    [4, -1, 12, 0],
    [4, 2, 0, 0],
    [4, 2, Number.POSITIVE_INFINITY, 0],
    [4, 2, 12, Number.NaN],
    [4, 2, 12, -0.01],
    [4, 2, 12, 1.01],
  ])('严格拒绝非正、非有限输入和越界进度', (resistance, inductance, sourceVoltage, progress) => {
    expect(() => seniorIdealRlEnergizingState(resistance, inductance, sourceVoltage, progress)).toThrow(RangeError);
  });

  it('拒绝导致稳态电流溢出的参数', () => {
    expect(() => seniorIdealRlEnergizingState(Number.MIN_VALUE, 1, Number.MAX_VALUE, 0.5)).toThrow(RangeError);
  });
});
