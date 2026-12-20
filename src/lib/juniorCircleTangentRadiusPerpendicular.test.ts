import { describe, expect, it } from 'vitest';
import { computeJuniorCircleTangentRadiusPerpendicular } from './juniorCircleTangentRadiusPerpendicular';

describe('computeJuniorCircleTangentRadiusPerpendicular', () => {
  it('computes the default point and a perpendicular unit tangent', () => {
    const state = computeJuniorCircleTangentRadiusPerpendicular(5, 60);
    expect(state.tangentPoint.x).toBeCloseTo(2.5, 12);
    expect(state.tangentPoint.y).toBeCloseTo(5 * Math.sqrt(3) / 2, 12);
    expect(Math.hypot(state.tangentPoint.x, state.tangentPoint.y)).toBeCloseTo(5, 12);
    expect(Math.hypot(state.unitTangent.x, state.unitTangent.y)).toBeCloseTo(1, 12);
    expect(state.dotProduct).toBeCloseTo(0, 12);
    expect(state.perpendicularAngleDeg).toBe(90);
  });

  it.each([
    [3, 30],
    [6, 150],
    [4.5, 90],
  ])('accepts inclusive display bounds and keeps the tangent perpendicular (r=%s, θ=%s°)', (radius, angleDeg) => {
    const state = computeJuniorCircleTangentRadiusPerpendicular(radius, angleDeg);
    expect(Math.hypot(state.tangentPoint.x, state.tangentPoint.y)).toBeCloseTo(radius, 12);
    expect(state.dotProduct).toBeCloseTo(0, 12);
  });

  it.each([
    [3, 30], [4, 45], [5, 90], [6, 135], [3.5, 150],
  ])('maintains a zero radius–tangent dot product for r=%s, θ=%s°', (radius, angleDeg) => {
    const state = computeJuniorCircleTangentRadiusPerpendicular(radius, angleDeg);
    expect(state.tangentPoint.x * state.unitTangent.x + state.tangentPoint.y * state.unitTangent.y).toBeCloseTo(0, 12);
  });

  it('rejects non-finite and out-of-range display inputs', () => {
    for (const radius of [Number.NaN, Number.POSITIVE_INFINITY, 0, 2.99, 6.01]) {
      expect(() => computeJuniorCircleTangentRadiusPerpendicular(radius, 60)).toThrow(RangeError);
    }
    for (const angleDeg of [Number.NaN, Number.NEGATIVE_INFINITY, 29.9, 150.1]) {
      expect(() => computeJuniorCircleTangentRadiusPerpendicular(5, angleDeg)).toThrow(RangeError);
    }
  });
});
