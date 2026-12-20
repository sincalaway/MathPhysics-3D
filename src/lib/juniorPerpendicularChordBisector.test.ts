import { describe, expect, it } from 'vitest';
import { computeJuniorPerpendicularChordBisector } from './juniorPerpendicularChordBisector';

describe('computeJuniorPerpendicularChordBisector', () => {
  it('computes the 3-4-5 right triangle and equal half-chords by default example', () => {
    const state = computeJuniorPerpendicularChordBisector(5, 0.6);
    expect(state.distance).toBeCloseTo(3, 12);
    expect(state.halfChord).toBeCloseTo(4, 12);
    expect(state.chordLength).toBeCloseTo(8, 12);
    expect(state.pointA.x).toBeCloseTo(-state.pointB.x, 12);
    expect(state.pointA.y).toBeCloseTo(state.pointB.y, 12);
    expect(Math.hypot(state.pointA.x, state.pointA.y)).toBeCloseTo(state.radius, 12);
    expect(Math.hypot(state.pointB.x, state.pointB.y)).toBeCloseTo(state.radius, 12);
    expect(state.foot.x).toBeCloseTo((state.pointA.x + state.pointB.x) / 2, 12);
    expect(state.halfChord ** 2 + state.distance ** 2).toBeCloseTo(state.radius ** 2, 12);
  });

  it.each([
    [3, 0.1],
    [6, 0.8],
  ])('accepts inclusive radius and distance-ratio boundaries r=%s, ρ=%s', (radius, distanceRatio) => {
    const state = computeJuniorPerpendicularChordBisector(radius, distanceRatio);
    expect(state.distance).toBeCloseTo(radius * distanceRatio, 12);
    expect(state.halfChord).toBeGreaterThan(0);
    expect(state.chordLength).toBeCloseTo(2 * state.halfChord, 12);
    expect(state.halfChord ** 2 + state.distance ** 2).toBeCloseTo(radius ** 2, 12);
  });

  it('rejects non-finite or out-of-range radii and ratios, including diameter/degenerate limits', () => {
    for (const radius of [Number.NaN, Number.POSITIVE_INFINITY, 0, 2.99, 6.01]) {
      expect(() => computeJuniorPerpendicularChordBisector(radius, 0.6)).toThrow(RangeError);
    }
    for (const distanceRatio of [Number.NaN, Number.NEGATIVE_INFINITY, 0, 0.09, 0.81, 1]) {
      expect(() => computeJuniorPerpendicularChordBisector(5, distanceRatio)).toThrow(RangeError);
    }
  });
});
