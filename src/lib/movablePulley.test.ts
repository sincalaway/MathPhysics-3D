import { describe, expect, it } from 'vitest';
import { movablePulleyState } from './movablePulley';

describe('movablePulleyState', () => {
  it('calculates half-force, double rope travel, equal work, and ideal efficiency', () => {
    const state = movablePulleyState(40, 0.6);
    expect(state.tensionN).toBe(20);
    expect(state.effortForceN).toBe(20);
    expect(state.ropePullDistanceM).toBe(1.2);
    expect(state.inputWorkJ).toBe(24);
    expect(state.usefulWorkJ).toBe(24);
    expect(state.mechanicalAdvantage).toBe(2);
    expect(state.efficiencyPercent).toBe(100);
  });

  it('scales with load and lift height without changing the ideal mechanical advantage', () => {
    const state = movablePulleyState(100, 1);
    expect(state.effortForceN).toBe(50);
    expect(state.ropePullDistanceM).toBe(2);
    expect(state.inputWorkJ).toBe(100);
    expect(state.usefulWorkJ).toBe(100);
    expect(state.mechanicalAdvantage).toBe(2);
  });

  it('rejects non-positive or non-finite inputs and arithmetic overflow', () => {
    expect(() => movablePulleyState(0, 0.6)).toThrow(/G>0/);
    expect(() => movablePulleyState(40, 0)).toThrow(/h>0/);
    expect(() => movablePulleyState(Number.NaN, 0.6)).toThrow(/有限数值/);
    expect(() => movablePulleyState(40, Number.POSITIVE_INFINITY)).toThrow(/有限数值/);
    expect(() => movablePulleyState(Number.MAX_VALUE, Number.MAX_VALUE)).toThrow(/有限数值范围/);
  });
});
