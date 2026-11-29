import { describe, expect, it } from 'vitest';
import { hookesLawState } from './hookesLaw';

describe('hookesLawState', () => {
  it('returns a negative restoring force for positive displacement', () => {
    expect(hookesLawState(200, 0.03)).toEqual({
      springConstantNPerM: 200,
      displacementM: 0.03,
      restoringForceN: -6,
      forceMagnitudeN: 6,
    });
  });

  it('returns a positive restoring force for negative displacement', () => {
    expect(hookesLawState(200, -0.03).restoringForceN).toBe(6);
    expect(hookesLawState(200, -0.03).forceMagnitudeN).toBe(6);
  });

  it('returns zero force at zero displacement without negative zero', () => {
    const state = hookesLawState(200, 0);
    expect(state.restoringForceN).toBe(0);
    expect(state.forceMagnitudeN).toBe(0);
    expect(Object.is(state.restoringForceN, -0)).toBe(false);
    expect(Object.is(state.forceMagnitudeN, -0)).toBe(false);
  });

  it('scales linearly when the spring constant or displacement doubles', () => {
    const baseline = hookesLawState(150, 0.02);
    expect(hookesLawState(300, 0.02).restoringForceN).toBe(2 * baseline.restoringForceN);
    expect(hookesLawState(150, 0.04).restoringForceN).toBe(2 * baseline.restoringForceN);
    expect(hookesLawState(300, 0.02).forceMagnitudeN).toBe(2 * baseline.forceMagnitudeN);
    expect(hookesLawState(150, 0.04).forceMagnitudeN).toBe(2 * baseline.forceMagnitudeN);
  });

  it.each([
    0,
    -1,
    Number.NaN,
    Number.POSITIVE_INFINITY,
  ])('rejects invalid spring constant: %s N/m', (springConstant) => {
    expect(() => hookesLawState(springConstant, 0.1)).toThrow(RangeError);
  });

  it.each([
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
  ])('rejects invalid displacement: %s m', (displacement) => {
    expect(() => hookesLawState(100, displacement)).toThrow(RangeError);
  });

  it('rejects a force-magnitude product that overflows', () => {
    expect(() => hookesLawState(Number.MAX_VALUE, 2)).toThrow(RangeError);
  });
});
