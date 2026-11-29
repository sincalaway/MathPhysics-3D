import { describe, expect, it } from 'vitest';
import { pulleySystemState } from './pulleySystem';

describe('pulleySystemState', () => {
  it('uses N=4 supporting strands to trade effort force for rope distance while conserving ideal work', () => {
    const state = pulleySystemState(120, 0.5, 4);
    expect(state.strandTensionN).toBe(30);
    expect(state.effortForceN).toBe(30);
    expect(state.ropePullDistanceM).toBe(2);
    expect(state.effortDirection).toBe('向下');
    expect(state.inputWorkJ).toBe(60);
    expect(state.usefulWorkJ).toBe(60);
    expect(state.mechanicalAdvantage).toBe(4);
    expect(state.efficiencyPercent).toBe(100);
  });

  it('supports real even and odd strand-count patterns and the corresponding free-end direction', () => {
    const expected = [
      { strands: 2, effort: 40, distance: 1.2, direction: '向下' },
      { strands: 3, effort: 80 / 3, distance: 1.8, direction: '向上' },
      { strands: 4, effort: 20, distance: 2.4, direction: '向下' },
      { strands: 5, effort: 16, distance: 3, direction: '向上' },
      { strands: 6, effort: 40 / 3, distance: 3.6, direction: '向下' },
    ] as const;

    for (const configuration of expected) {
      const state = pulleySystemState(80, 0.6, configuration.strands);
      expect(state.effortForceN).toBeCloseTo(configuration.effort);
      expect(state.ropePullDistanceM).toBeCloseTo(configuration.distance);
      expect(state.effortDirection).toBe(configuration.direction);
      expect(state.inputWorkJ).toBeCloseTo(state.usefulWorkJ);
      expect(state.mechanicalAdvantage).toBe(configuration.strands);
    }
  });

  it('rejects invalid strand counts, non-positive inputs, non-finite values, and overflow', () => {
    expect(() => pulleySystemState(80, 0.6, 0)).toThrow(/只支持整数 2、3、4、5 或 6/);
    expect(() => pulleySystemState(80, 0.6, 2.5)).toThrow(/只支持整数 2、3、4、5 或 6/);
    expect(() => pulleySystemState(80, 0.6, 7)).toThrow(/只支持整数 2、3、4、5 或 6/);
    expect(() => pulleySystemState(0, 0.6, 4)).toThrow(/G>0/);
    expect(() => pulleySystemState(80, -0.1, 4)).toThrow(/h>0/);
    expect(() => pulleySystemState(Number.NaN, 0.6, 4)).toThrow(/有限数值/);
    expect(() => pulleySystemState(80, Number.POSITIVE_INFINITY, 4)).toThrow(/有限数值/);
    expect(() => pulleySystemState(Number.MAX_VALUE, Number.MAX_VALUE, 4)).toThrow(/有限数值范围/);
  });
});
