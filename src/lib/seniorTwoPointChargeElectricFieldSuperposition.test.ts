import { describe, expect, it } from 'vitest';
import { seniorTwoPointChargeElectricFieldSuperpositionState } from './seniorTwoPointChargeElectricFieldSuperposition';

describe('高中物理：同一直线上两个点电荷的电场叠加', () => {
  it('按 q1 在左、q2 在右的约定计算带符号分量并相加', () => {
    const state = seniorTwoPointChargeElectricFieldSuperpositionState(2, 1, 20, 40);
    expect(state.distance1M).toBeCloseTo(0.2, 12);
    expect(state.distance2M).toBeCloseTo(0.4, 12);
    expect(state.field1X_NPerC).toBeCloseTo(449377.589615, 6);
    expect(state.field2X_NPerC).toBeCloseTo(-56172.198701875, 6);
    expect(state.netFieldX_NPerC).toBeCloseTo(393205.390913125, 6);
    expect(state.netFieldMagnitudeNPerC).toBeCloseTo(393205.390913125, 6);
    expect(state.netFieldDirection).toBe(1);
  });

  it('等量同号且场点居中时，两贡献相消，零矢量没有方向', () => {
    const state = seniorTwoPointChargeElectricFieldSuperpositionState(1, 1, 30, 30);
    expect(state.field1X_NPerC).toBeCloseTo(99861.68658, 5);
    expect(state.field2X_NPerC).toBeCloseTo(-99861.68658, 5);
    expect(state.netFieldX_NPerC).toBe(0);
    expect(state.netFieldMagnitudeNPerC).toBe(0);
    expect(state.netFieldDirection).toBe(0);
  });

  it('等量异号且场点居中时，两贡献同向相加', () => {
    const state = seniorTwoPointChargeElectricFieldSuperpositionState(1, -1, 30, 30);
    expect(state.field1X_NPerC).toBeCloseTo(99861.68658, 5);
    expect(state.field2X_NPerC).toBeCloseTo(99861.68658, 5);
    expect(state.netFieldX_NPerC).toBeCloseTo(199723.37316, 5);
    expect(state.netFieldDirection).toBe(1);
  });

  it('零源电荷贡献为零；两个零源场强均为零且方向无定义', () => {
    const state = seniorTwoPointChargeElectricFieldSuperpositionState(0, 0, 30, 30);
    expect(state.field1X_NPerC).toBe(0);
    expect(state.field2X_NPerC).toBe(0);
    expect(state.netFieldX_NPerC).toBe(0);
    expect(state.netFieldDirection).toBe(0);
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
    expect(() => seniorTwoPointChargeElectricFieldSuperpositionState(...args)).toThrow(RangeError);
  });
});
