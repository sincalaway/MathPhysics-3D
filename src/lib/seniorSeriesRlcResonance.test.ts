import { describe, expect, it } from 'vitest';
import { seniorSeriesRlcResonanceState } from './seniorSeriesRlcResonance';

const defaults = { inductanceH: 0.01, capacitanceF: 0.0001, resistanceOhm: 10, sourceVoltageRmsV: 12, frequencyRatio: 1 };
const stateAt = (frequencyRatio: number, phaseProgress = 0.25, overrides: Partial<typeof defaults> = {}) =>
  seniorSeriesRlcResonanceState({ ...defaults, ...overrides, frequencyRatio }, phaseProgress);

describe('受迫串联 RLC 正弦稳态与共振数值模型', () => {
  it('默认频率比为 1 时满足共振、电流最大和电压电流同相', () => {
    const state = stateAt(1);
    expect(state.resonantAngularFrequencyRadPerS).toBe(1000);
    expect(state.resonantFrequencyHz).toBeCloseTo(159.1549430919, 10);
    expect(state.frequencyHz).toBeCloseTo(state.resonantFrequencyHz, 12);
    expect(state.inductiveReactanceOhm).toBe(10);
    expect(state.capacitiveReactanceOhm).toBe(10);
    expect(state.netReactanceOhm).toBe(0);
    expect(state.impedanceOhm).toBe(10);
    expect(state.currentRmsA).toBe(1.2);
    expect(state.currentRmsA).toBe(state.resonantCurrentRmsA);
    expect(state.phaseAngleRad).toBe(0);
    expect(state.powerFactor).toBe(1);
    expect(state.averagePowerW).toBeCloseTo(14.4, 12);
  });

  it('低于共振时呈容性且电流超前，高于共振时呈感性且电流滞后', () => {
    const capacitive = stateAt(0.5, 0);
    const inductive = stateAt(2, 0);
    expect(capacitive.netReactanceOhm).toBe(-15);
    expect(capacitive.phaseAngleRad).toBeLessThan(0);
    expect(capacitive.currentInstantaneousA).toBeGreaterThan(0);
    expect(inductive.netReactanceOhm).toBe(15);
    expect(inductive.phaseAngleRad).toBeGreaterThan(0);
    expect(inductive.currentInstantaneousA).toBeLessThan(0);
    expect(inductive.impedanceOhm).toBeCloseTo(capacitive.impedanceOhm, 12);
    expect(inductive.currentRmsA).toBeCloseTo(capacitive.currentRmsA, 12);
    expect(inductive.phaseAngleRad).toBeCloseTo(-capacitive.phaseAngleRad, 12);
  });

  it('满足阻抗、功率因数、平均功率与各元件电压关系', () => {
    for (const frequencyRatio of [0.2, 0.5, 0.8, 1, 1.4, 2]) {
      const state = stateAt(frequencyRatio, 0.37, { resistanceOhm: 7, sourceVoltageRmsV: 18 });
      expect(state.impedanceOhm).toBeCloseTo(Math.hypot(7, state.inductiveReactanceOhm - state.capacitiveReactanceOhm), 12);
      expect(state.currentRmsA).toBeCloseTo(18 / state.impedanceOhm, 12);
      expect(state.powerFactor).toBeCloseTo(7 / state.impedanceOhm, 12);
      expect(state.averagePowerW).toBeCloseTo(state.currentRmsA ** 2 * 7, 12);
      expect(state.averagePowerW).toBeCloseTo(18 * state.currentRmsA * state.powerFactor, 12);
      expect(Math.hypot(state.resistorVoltageRmsV, state.inductorVoltageRmsV - state.capacitorVoltageRmsV)).toBeCloseTo(18, 10);
      expect(state.instantaneousKvlErrorV).toBeCloseTo(0, 11);
    }
  });

  it('单周期相位进度映射 t=p/f，周期端点回到相同瞬时状态', () => {
    const start = stateAt(0.75, 0);
    const quarter = stateAt(0.75, 0.25);
    const end = stateAt(0.75, 1);
    expect(start.timeS).toBe(0);
    expect(quarter.timeS).toBeCloseTo(quarter.periodS / 4, 12);
    expect(end.timeS).toBeCloseTo(end.periodS, 12);
    expect(end.sourceVoltageInstantaneousV).toBe(start.sourceVoltageInstantaneousV);
    expect(end.currentInstantaneousA).toBeCloseTo(start.currentInstantaneousA, 12);
    expect(end.instantaneousKvlErrorV).toBeCloseTo(0, 11);
  });

  it('滑块范围端点组合的计算仍有限且满足相量电压关系', () => {
    for (const inductanceH of [0.005, 0.05]) {
      for (const capacitanceF of [0.00001, 0.0001]) {
        for (const resistanceOhm of [2, 20]) {
      for (const frequencyRatio of [0.2, 2]) {
            const state = stateAt(frequencyRatio, 0.63, { inductanceH, capacitanceF, resistanceOhm, sourceVoltageRmsV: 24 });
            expect(Object.values(state).every((value) => typeof value === 'number' && Number.isFinite(value))).toBe(true);
            expect(Math.hypot(state.resistorVoltageRmsV, state.inductorVoltageRmsV - state.capacitorVoltageRmsV)).toBeCloseTo(24, 9);
            expect(state.instantaneousKvlErrorV).toBeCloseTo(0, 10);
          }
        }
      }
    }
  });

  it.each([
    [{ ...defaults, inductanceH: 0 }],
    [{ ...defaults, capacitanceF: -1 }],
    [{ ...defaults, resistanceOhm: 0 }],
    [{ ...defaults, sourceVoltageRmsV: 0 }],
    [{ ...defaults, frequencyRatio: 0 }],
    [{ ...defaults, inductanceH: Number.NaN }],
    [{ ...defaults, capacitanceF: Number.POSITIVE_INFINITY }],
  ])('拒绝非正或非有限电路参数 %#', (parameters) => {
    expect(() => seniorSeriesRlcResonanceState(parameters, 0.5)).toThrow(RangeError);
  });

  it.each([-0.01, 1.01, Number.NaN, Number.POSITIVE_INFINITY])('拒绝越界或非有限的相位进度 %s', (phaseProgress) => {
    expect(() => seniorSeriesRlcResonanceState(defaults, phaseProgress)).toThrow(RangeError);
  });

  it('拒绝数值不可表示的极端组合', () => {
    expect(() => seniorSeriesRlcResonanceState({ ...defaults, inductanceH: Number.MIN_VALUE, capacitanceF: Number.MIN_VALUE }, 0.5)).toThrow(RangeError);
    expect(() => seniorSeriesRlcResonanceState({ ...defaults, frequencyRatio: Number.MAX_VALUE }, 0.5)).toThrow(RangeError);
  });
});
