import { describe, expect, it } from 'vitest';
import { specificHeatState } from './specificHeat';

describe('specificHeatState', () => {
  it('computes transferred heat in joules and kilojoules', () => {
    expect(specificHeatState(0.5, 4184, 50)).toEqual({
      massKg: 0.5,
      specificHeatJPerKgC: 4184,
      temperatureChangeC: 50,
      heatJ: 104600,
      heatKJ: 104.6,
    });
  });

  it('keeps a zero temperature rise as a valid zero-transfer boundary', () => {
    expect(specificHeatState(1, 385, 0).heatJ).toBe(0);
  });

  it('scales linearly with mass, specific heat, and temperature change', () => {
    const baseline = specificHeatState(0.5, 4184, 20).heatJ;
    expect(specificHeatState(1, 4184, 20).heatJ).toBe(baseline * 2);
    expect(specificHeatState(0.5, 8368, 20).heatJ).toBe(baseline * 2);
    expect(specificHeatState(0.5, 4184, 40).heatJ).toBe(baseline * 2);
  });

  it('distinguishes material values when mass and temperature rise are equal', () => {
    expect(specificHeatState(1, 4184, 50).heatJ).toBe(209200);
    expect(specificHeatState(1, 385, 50).heatJ).toBe(19250);
  });

  it.each([
    [0, 4184, 50],
    [-1, 4184, 50],
    [0.5, 0, 50],
    [0.5, -1, 50],
    [0.5, 4184, -1],
    [Number.NaN, 4184, 50],
    [0.5, Number.POSITIVE_INFINITY, 50],
    [0.5, 4184, Number.NaN],
  ])('rejects invalid inputs %s, %s, %s', (...args) => {
    expect(() => specificHeatState(...args)).toThrow(RangeError);
  });

  it('rejects output overflow', () => {
    expect(() => specificHeatState(1e200, 1e200, 1e200)).toThrow(/超出有限数值范围/);
  });
});
