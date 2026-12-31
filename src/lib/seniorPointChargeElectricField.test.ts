import { describe, expect, it } from 'vitest';
import { seniorPointChargeElectricFieldState } from './seniorPointChargeElectricField';

describe('seniorPointChargeElectricFieldState', () => {
  it('converts μC and cm to SI and computes the default outward field', () => {
    const state = seniorPointChargeElectricFieldState(2, 30);
    expect(state.sourceChargeC).toBe(2e-6);
    expect(state.distanceM).toBeCloseTo(0.3, 15);
    expect(state.fieldMagnitudeNPerC).toBeCloseTo(199723.3731622222, 8);
    expect(state.radialFieldComponentNPerC).toBeCloseTo(199723.3731622222, 8);
    expect(state.direction).toBe('outward');
    expect(state.radialDirection).toBe(1);
  });

  it('reverses the radial direction for a negative source charge', () => {
    const state = seniorPointChargeElectricFieldState(-2, 30);
    expect(state.fieldMagnitudeNPerC).toBeCloseTo(199723.3731622222, 8);
    expect(state.radialFieldComponentNPerC).toBeCloseTo(-199723.3731622222, 8);
    expect(state.direction).toBe('inward');
    expect(state.radialDirection).toBe(-1);
  });

  it('reduces field magnitude to one quarter when distance doubles', () => {
    const near = seniorPointChargeElectricFieldState(2, 30);
    const far = seniorPointChargeElectricFieldState(2, 60);
    expect(far.fieldMagnitudeNPerC).toBeCloseTo(near.fieldMagnitudeNPerC / 4, 10);
  });

  it('returns zero field and no defined direction for a zero source charge', () => {
    expect(seniorPointChargeElectricFieldState(0, 30)).toMatchObject({
      fieldMagnitudeNPerC: 0,
      radialFieldComponentNPerC: 0,
      direction: 'undefined',
      radialDirection: 0,
    });
  });

  it('rejects nonzero charge and field values that underflow the numeric range', () => {
    expect(() => seniorPointChargeElectricFieldState(Number.MIN_VALUE, 30)).toThrow(RangeError);
    expect(() => seniorPointChargeElectricFieldState(-Number.MIN_VALUE, 30)).toThrow(RangeError);
    expect(() => seniorPointChargeElectricFieldState(1e-317, 1e156)).toThrow(RangeError);
  });

  it.each([
    [Number.NaN, 30],
    [Number.POSITIVE_INFINITY, 30],
    [1, 0],
    [1, -1],
    [1, 1e-300],
    [1, 1e200],
    [1e308, 30],
  ])('rejects invalid or non-finite input/results: %s μC, %s cm', (charge, distance) => {
    expect(() => seniorPointChargeElectricFieldState(charge, distance)).toThrow(RangeError);
  });
});
