import { describe, expect, it } from 'vitest';
import { seniorCoulombsLawState } from './seniorCoulombsLaw';

describe('seniorCoulombsLawState', () => {
  it('converts μC and cm to SI and computes the default attractive force', () => {
    const state = seniorCoulombsLawState(2, -3, 30);
    expect(state.charge1C).toBe(2e-6);
    expect(state.charge2C).toBe(-3e-6);
    expect(state.separationM).toBeCloseTo(0.3, 15);
    expect(state.forceMagnitudeN).toBeCloseTo(0.5991701194866667, 14);
    expect(state.interaction).toBe('attractive');
    expect(state.forceOnCharge1Direction).toBe(1);
    expect(state.forceOnCharge2Direction).toBe(-1);
  });

  it('repels like charges with equal force magnitudes and opposite directions', () => {
    const state = seniorCoulombsLawState(-2, -3, 30);
    expect(state.forceMagnitudeN).toBeCloseTo(0.5991701194866667, 14);
    expect(state.interaction).toBe('repulsive');
    expect(state.forceOnCharge1Direction).toBe(-1);
    expect(state.forceOnCharge2Direction).toBe(1);
  });

  it('reduces force to one quarter when the separation doubles', () => {
    const near = seniorCoulombsLawState(2, 3, 30);
    const far = seniorCoulombsLawState(2, 3, 60);
    expect(far.forceMagnitudeN).toBeCloseTo(near.forceMagnitudeN / 4, 14);
  });

  it('returns zero force and no direction when either charge is zero', () => {
    expect(seniorCoulombsLawState(0, -5, 10)).toMatchObject({
      forceMagnitudeN: 0,
      interaction: 'neutral',
      forceOnCharge1Direction: 0,
      forceOnCharge2Direction: 0,
    });
  });

  it.each([
    [Number.NaN, 1, 30],
    [1, Number.POSITIVE_INFINITY, 30],
    [1, 1, 0],
    [1, 1, -1],
    [1e308, 1e308, 1e-300],
  ])('rejects invalid or non-finite input/results: %s, %s, %s', (...args) => {
    expect(() => seniorCoulombsLawState(args[0] as number, args[1] as number, args[2] as number)).toThrow(RangeError);
  });
});
