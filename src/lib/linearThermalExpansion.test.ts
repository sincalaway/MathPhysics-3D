import { describe, expect, it } from 'vitest';
import { linearThermalExpansionState } from './linearThermalExpansion';

describe('linearThermalExpansionState', () => {
  it('computes representative aluminum expansion and converts metres to millimetres', () => {
    expect(linearThermalExpansionState(2, 25, 40)).toEqual({
      initialLengthM: 2,
      alphaMicroPerC: 25,
      alphaPerC: 0.000025,
      temperatureChangeC: 40,
      lengthChangeM: 0.002,
      lengthChangeMm: 2,
      finalLengthM: 2.002,
      relativeChange: 0.001,
    });
  });

  it('supports negative temperature differences as contraction', () => {
    const state = linearThermalExpansionState(2, 12, -20);
    expect(state.lengthChangeM).toBeCloseTo(-0.00048, 12);
    expect(state.lengthChangeMm).toBeCloseTo(-0.48, 12);
    expect(state.finalLengthM).toBeCloseTo(1.99952, 12);
    expect(state.relativeChange).toBeCloseTo(-0.00024, 12);
  });

  it('scales with initial length, coefficient and temperature change', () => {
    expect(linearThermalExpansionState(3, 17, 50).lengthChangeMm).toBeCloseTo(2.55, 12);
    expect(linearThermalExpansionState(4, 25, 20).lengthChangeMm)
      .toBeCloseTo(2 * linearThermalExpansionState(2, 25, 20).lengthChangeMm, 12);
  });

  it('returns no change for a zero temperature difference', () => {
    const state = linearThermalExpansionState(1.25, 17, 0);
    expect(state.lengthChangeM).toBe(0);
    expect(state.lengthChangeMm).toBe(0);
    expect(state.finalLengthM).toBe(1.25);
  });

  it.each([
    [0, 25, 20],
    [-1, 25, 20],
    [Number.NaN, 25, 20],
    [Number.POSITIVE_INFINITY, 25, 20],
    [2, 0, 20],
    [2, -1, 20],
    [2, Number.NaN, 20],
    [2, Number.POSITIVE_INFINITY, 20],
    [2, 25, Number.NaN],
    [2, 25, Number.NEGATIVE_INFINITY],
  ])('rejects invalid input: %s m, %s micro/°C, ΔT=%s°C', (length, alpha, temperatureChange) => {
    expect(() => linearThermalExpansionState(length, alpha, temperatureChange)).toThrow(RangeError);
  });

  it('rejects overflow and a non-positive computed final length', () => {
    expect(() => linearThermalExpansionState(Number.MAX_VALUE, 25, 50))
      .toThrow(/超出有效有限数值范围/);
    expect(() => linearThermalExpansionState(1, 1_000_000, -2))
      .toThrow(/超出有效有限数值范围/);
  });
});
