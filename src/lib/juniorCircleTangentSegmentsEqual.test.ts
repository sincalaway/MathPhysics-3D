import { describe, expect, it } from 'vitest';
import { computeJuniorCircleTangentSegmentsEqual } from './juniorCircleTangentSegmentsEqual';

describe('computeJuniorCircleTangentSegmentsEqual', () => {
  it('computes the default 3–4–5 example and equal perpendicular tangents', () => {
    const state = computeJuniorCircleTangentSegmentsEqual(3, 2);
    expect(state.centerDistance).toBe(5);
    expect(state.tangentLength).toBe(4);
    expect(state.upperTangentPoint.x).toBeCloseTo(1.8, 12);
    expect(state.upperTangentPoint.y).toBeCloseTo(2.4, 12);
    expect(state.lowerTangentPoint.x).toBeCloseTo(1.8, 12);
    expect(state.lowerTangentPoint.y).toBeCloseTo(-2.4, 12);
    expect(state.upperTangentLength).toBeCloseTo(4, 12);
    expect(state.lowerTangentLength).toBeCloseTo(4, 12);
    expect(state.lengthDifference).toBeCloseTo(0, 12);
    expect(state.upperOrthogonalityDot).toBeCloseTo(0, 12);
    expect(state.lowerOrthogonalityDot).toBeCloseTo(0, 12);
  });

  it.each([
    [2, 1],
    [6, 4],
    [4.5, 3.5],
  ])('preserves tangent geometry for finite display inputs r=%s, δ=%s', (radius, clearance) => {
    const state = computeJuniorCircleTangentSegmentsEqual(radius, clearance);
    expect(state.centerDistance).toBeGreaterThan(radius);
    expect(state.tangentLength).toBeCloseTo(
      Math.sqrt(state.centerDistance ** 2 - radius ** 2),
      12,
    );
    expect(state.upperTangentLength).toBeCloseTo(state.lowerTangentLength, 12);
    expect(state.upperTangentLength).toBeCloseTo(state.tangentLength, 12);
    expect(state.upperOrthogonalityDot).toBeCloseTo(0, 12);
    expect(state.lowerOrthogonalityDot).toBeCloseTo(0, 12);
    expect(Math.hypot(state.upperTangentPoint.x, state.upperTangentPoint.y)).toBeCloseTo(radius, 12);
    expect(Math.hypot(state.lowerTangentPoint.x, state.lowerTangentPoint.y)).toBeCloseTo(radius, 12);
  });

  it('rejects non-finite and out-of-range display parameters', () => {
    for (const radius of [Number.NaN, Number.POSITIVE_INFINITY, 1.99, 6.01]) {
      expect(() => computeJuniorCircleTangentSegmentsEqual(radius, 2)).toThrow(RangeError);
    }
    for (const clearance of [Number.NaN, Number.NEGATIVE_INFINITY, 0.99, 4.01]) {
      expect(() => computeJuniorCircleTangentSegmentsEqual(3, clearance)).toThrow(RangeError);
    }
  });
});
