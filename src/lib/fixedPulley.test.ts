import { describe, expect, it } from 'vitest';
import { fixedPulleyState } from './fixedPulley';

describe('fixedPulleyState', () => {
  it('calculates equal load and effort forces, equal travel, and ideal work', () => {
    const state = fixedPulleyState(5, 9.8, 0.5);
    expect(state.loadWeightN).toBe(49);
    expect(state.tensionN).toBe(49);
    expect(state.effortForceN).toBe(49);
    expect(state.ropePullDistanceM).toBe(0.5);
    expect(state.inputWorkJ).toBe(24.5);
    expect(state.usefulWorkJ).toBe(24.5);
    expect(state.mechanicalAdvantage).toBe(1);
    expect(state.efficiencyPercent).toBe(100);
  });

  it('scales with mass, gravity, and lift height without multiplying force or distance', () => {
    const state = fixedPulleyState(2.5, 9.8, 0.8);
    expect(state.loadWeightN).toBe(24.5);
    expect(state.effortForceN).toBe(24.5);
    expect(state.ropePullDistanceM).toBe(0.8);
    expect(state.inputWorkJ).toBe(19.6);
    expect(state.usefulWorkJ).toBe(19.6);
    expect(state.mechanicalAdvantage).toBe(1);
  });

  it('rejects non-positive or non-finite inputs and arithmetic overflow', () => {
    expect(() => fixedPulleyState(0, 9.8, 0.5)).toThrow(/均为正数/);
    expect(() => fixedPulleyState(5, 0, 0.5)).toThrow(/均为正数/);
    expect(() => fixedPulleyState(5, 9.8, 0)).toThrow(/均为正数/);
    expect(() => fixedPulleyState(Number.NaN, 9.8, 0.5)).toThrow(/有限数值/);
    expect(() => fixedPulleyState(5, 9.8, Number.POSITIVE_INFINITY)).toThrow(/有限数值/);
    expect(() => fixedPulleyState(Number.MAX_VALUE, 9.8, Number.MAX_VALUE)).toThrow(/有限数值范围/);
  });
});
