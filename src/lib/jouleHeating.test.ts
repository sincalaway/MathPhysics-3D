import { describe, expect, it } from 'vitest';
import { jouleHeatingState } from './jouleHeating';

describe('jouleHeatingState', () => {
  it('computes power and heat for a fixed resistor under steady DC', () => {
    expect(jouleHeatingState(0.5, 20, 60)).toEqual({
      currentA: 0.5,
      resistanceOhm: 20,
      durationSeconds: 60,
      powerW: 5,
      heatJ: 300,
      heatWh: 300 / 3600,
    });
  });

  it('keeps zero current and zero duration as valid zero-heat boundaries', () => {
    expect(jouleHeatingState(0, 60, 600).heatJ).toBe(0);
    expect(jouleHeatingState(2, 10, 0).heatJ).toBe(0);
  });

  it('scales with the square of current and linearly with resistance and time', () => {
    const baseline = jouleHeatingState(0.5, 20, 60).heatJ;
    expect(jouleHeatingState(1, 20, 60).heatJ).toBe(baseline * 4);
    expect(jouleHeatingState(0.5, 40, 60).heatJ).toBe(baseline * 2);
    expect(jouleHeatingState(0.5, 20, 120).heatJ).toBe(baseline * 2);
  });

  it.each([
    [-0.1, 20, 60],
    [0.5, 0, 60],
    [0.5, -1, 60],
    [0.5, 20, -1],
    [Number.NaN, 20, 60],
    [0.5, Number.POSITIVE_INFINITY, 60],
  ])('rejects invalid inputs %s, %s, %s', (...args) => {
    expect(() => jouleHeatingState(...args)).toThrow(RangeError);
  });

  it('rejects outputs that overflow finite-number range', () => {
    expect(() => jouleHeatingState(1e200, 20, 60)).toThrow(/超出有限数值范围/);
  });
});
