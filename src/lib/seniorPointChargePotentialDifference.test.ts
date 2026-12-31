import { describe, expect, it } from 'vitest';
import { seniorPointChargePotentialDifferenceState } from './seniorPointChargePotentialDifference';

describe('高中物理：单个点电荷产生的两点间电势差', () => {
  it('按 ΔV_AB=V_B−V_A 计算默认正源电荷的负电势差', () => {
    const state = seniorPointChargePotentialDifferenceState(2, 20, 40);
    expect(state.distanceAM).toBeCloseTo(0.2, 12);
    expect(state.distanceBM).toBeCloseTo(0.4, 12);
    expect(state.potentialAV).toBeCloseTo(89875.517923, 6);
    expect(state.potentialBV).toBeCloseTo(44937.7589615, 6);
    expect(state.deltaVAB).toBeCloseTo(-44937.7589615, 6);
    expect(state.deltaSign).toBe('negative');
  });

  it('保留方向次序：负源电荷由近到远时 ΔV_AB 为正', () => {
    const state = seniorPointChargePotentialDifferenceState(-2, 20, 40);
    expect(state.potentialAV).toBeCloseTo(-89875.517923, 6);
    expect(state.potentialBV).toBeCloseTo(-44937.7589615, 6);
    expect(state.deltaVAB).toBeCloseTo(44937.7589615, 6);
    expect(state.deltaSign).toBe('positive');
  });

  it('Q 为零或两点等距时电势差为零', () => {
    expect(seniorPointChargePotentialDifferenceState(0, 20, 40)).toMatchObject({ potentialAV: 0, potentialBV: 0, deltaVAB: 0, deltaSign: 'zero' });
    expect(seniorPointChargePotentialDifferenceState(2, 30, 30)).toMatchObject({ deltaVAB: 0, deltaSign: 'zero' });
  });

  it.each([
    [Number.NaN, 20, 40], [2, 0, 40], [2, 20, -1], [2, Number.POSITIVE_INFINITY, 40],
    [Number.MIN_VALUE, 20, 40], [1e308, 20, 40], [2, Number.MIN_VALUE, 40],
  ])('rejects invalid or non-finite inputs: Q=%s, rA=%s, rB=%s', (...args) => {
    expect(() => seniorPointChargePotentialDifferenceState(...args)).toThrow(RangeError);
  });
});
