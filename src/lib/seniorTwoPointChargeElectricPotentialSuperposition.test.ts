import { describe, expect, it } from 'vitest';
import { seniorTwoPointChargeElectricPotentialSuperpositionState } from './seniorTwoPointChargeElectricPotentialSuperposition';

describe('高中物理：同一直线上两个点电荷的标量电势叠加', () => {
  it('保留两个带符号源电势并按标量代数和相加', () => {
    const state = seniorTwoPointChargeElectricPotentialSuperpositionState(2, -1, 20, 40);
    expect(state.distance1M).toBeCloseTo(0.2, 12);
    expect(state.distance2M).toBeCloseTo(0.4, 12);
    expect(state.potential1V).toBeCloseTo(89875.517923, 6);
    expect(state.potential2V).toBeCloseTo(-22468.87948075, 6);
    expect(state.totalPotentialV).toBeCloseTo(67406.63844225, 6);
  });

  it('等量同号且等距时，两项同号相加', () => {
    const state = seniorTwoPointChargeElectricPotentialSuperpositionState(1, 1, 30, 30);
    expect(state.potential1V).toBeCloseTo(29958.5059743333, 8);
    expect(state.potential2V).toBeCloseTo(29958.5059743333, 8);
    expect(state.totalPotentialV).toBeCloseTo(59917.0119486667, 8);
  });

  it('等量异号且等距时，两项抵消为零标量', () => {
    const state = seniorTwoPointChargeElectricPotentialSuperpositionState(1, -1, 30, 30);
    expect(state.potential1V).toBeCloseTo(29958.5059743333, 8);
    expect(state.potential2V).toBeCloseTo(-29958.5059743333, 8);
    expect(state.totalPotentialV).toBe(0);
  });

  it('零源电荷贡献为零；单个零贡献不改变另一个源的电势', () => {
    const oneSource = seniorTwoPointChargeElectricPotentialSuperpositionState(0, -2, 30, 20);
    expect(oneSource.potential1V).toBe(0);
    expect(oneSource.potential2V).toBeCloseTo(-89875.517923, 6);
    expect(oneSource.totalPotentialV).toBe(oneSource.potential2V);

    const noSources = seniorTwoPointChargeElectricPotentialSuperpositionState(0, 0, 30, 30);
    expect(noSources.totalPotentialV).toBe(0);
  });

  it.each([
    [Number.NaN, 1, 30, 30],
    [1, Number.POSITIVE_INFINITY, 30, 30],
    [1, 1, 0, 30],
    [1, 1, 30, -1],
    [Number.MIN_VALUE, 1, 30, 30],
    [Number.MAX_VALUE, 1, 30, 30],
    [1, 1, Number.MIN_VALUE, 30],
  ])('rejects values outside the finite physical/numeric domain: %s', (...args) => {
    expect(() => seniorTwoPointChargeElectricPotentialSuperpositionState(...args)).toThrow(RangeError);
  });
});
