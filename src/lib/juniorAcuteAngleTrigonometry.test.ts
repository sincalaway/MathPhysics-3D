import { describe, expect, it } from 'vitest';
import { computeJuniorAcuteAngleTrigonometry } from './juniorAcuteAngleTrigonometry';

describe('computeJuniorAcuteAngleTrigonometry', () => {
  it('computes the side ratios of a 3:4:5 right triangle', () => {
    const angleDeg = Math.atan2(3, 4) * 180 / Math.PI;
    const state = computeJuniorAcuteAngleTrigonometry(angleDeg, 5);

    expect(state.oppositeCm).toBeCloseTo(3, 12);
    expect(state.adjacentCm).toBeCloseTo(4, 12);
    expect(state.sin).toBeCloseTo(3 / 5, 12);
    expect(state.cos).toBeCloseTo(4 / 5, 12);
    expect(state.tan).toBeCloseTo(3 / 4, 12);
    expect(state.tan).toBeCloseTo(state.sin / state.cos, 12);
  });

  it('keeps all three ratios when the triangle is scaled at the same angle', () => {
    const small = computeJuniorAcuteAngleTrigonometry(36.87, 5);
    const large = computeJuniorAcuteAngleTrigonometry(36.87, 7.5);

    expect(large.oppositeCm / small.oppositeCm).toBeCloseTo(1.5, 12);
    expect(large.adjacentCm / small.adjacentCm).toBeCloseTo(1.5, 12);
    expect(large.hypotenuseCm / small.hypotenuseCm).toBeCloseTo(1.5, 12);
    expect(large.sin).toBeCloseTo(small.sin, 12);
    expect(large.cos).toBeCloseTo(small.cos, 12);
    expect(large.tan).toBeCloseTo(small.tan, 12);
  });

  it('rejects zero, right, obtuse and non-finite angles', () => {
    for (const angle of [0, 90, 120, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => computeJuniorAcuteAngleTrigonometry(angle, 5)).toThrow(RangeError);
    }
  });

  it('rejects zero, negative and non-finite hypotenuse lengths', () => {
    for (const length of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => computeJuniorAcuteAngleTrigonometry(30, length)).toThrow(RangeError);
    }
  });

  it('rejects a positive finite input when a side underflows to zero', () => {
    expect(() => computeJuniorAcuteAngleTrigonometry(1, Number.MIN_VALUE)).toThrow(RangeError);
  });
});
