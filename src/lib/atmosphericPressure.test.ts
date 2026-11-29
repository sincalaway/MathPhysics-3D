import { describe, expect, it } from 'vitest';
import {
  atmosphericPressureBarometerState,
  STANDARD_ATMOSPHERIC_PRESSURE_PA,
} from './atmosphericPressure';

describe('atmosphericPressureBarometerState', () => {
  it('matches standard atmospheric pressure to about 760 mm of mercury', () => {
    const state = atmosphericPressureBarometerState(STANDARD_ATMOSPHERIC_PRESSURE_PA);
    expect(state.mercuryColumnHeightM).toBeCloseTo(0.7594666307, 9);
    expect(state.mercuryColumnHeightM * 1000).toBeCloseTo(759.47, 1);
    expect(state.atmosphericPressurePa).toBe(101325);
  });

  it('gives an equivalent water column of about 10.3 m', () => {
    const state = atmosphericPressureBarometerState(STANDARD_ATMOSPHERIC_PRESSURE_PA);
    expect(state.waterEquivalentHeightM).toBeCloseTo(10.3287461774, 8);
    expect(state.mercuryToWaterDensityRatio).toBeCloseTo(13.6, 12);
  });

  it('recalculates both column heights when atmospheric pressure changes', () => {
    const state = atmosphericPressureBarometerState(100000);
    expect(state.mercuryColumnHeightM).toBeCloseTo(0.7495352881, 9);
    expect(state.waterEquivalentHeightM).toBeCloseTo(10.19368, 4);
  });

  it.each([
    [0, 13600, 1000, 9.81],
    [-1, 13600, 1000, 9.81],
    [Number.NaN, 13600, 1000, 9.81],
    [101325, 0, 1000, 9.81],
    [101325, 13600, Number.POSITIVE_INFINITY, 9.81],
    [101325, 13600, 1000, -9.81],
  ])('rejects non-positive or non-finite physical inputs %s, %s, %s, %s', (...values) => {
    expect(() => atmosphericPressureBarometerState(...values)).toThrow(RangeError);
  });
});
