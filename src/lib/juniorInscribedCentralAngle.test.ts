import { describe, expect, it } from 'vitest';
import { computeJuniorInscribedCentralAngle } from './juniorInscribedCentralAngle';

describe('computeJuniorInscribedCentralAngle', () => {
  it('computes the default symmetric points and half-angle relation', () => {
    const state = computeJuniorInscribedCentralAngle(100, 180);
    expect(state.centralAngle).toBe(100);
    expect(state.inscribedAngle).toBe(50);
    expect(state.radius).toBe(4);
    expect(state.pointA.x).toBeCloseTo(state.pointB.x, 12);
    expect(state.pointA.y).toBeCloseTo(-state.pointB.y, 12);
    expect(state.pointC.x).toBeCloseTo(-4, 12);
    expect(state.pointC.y).toBeCloseTo(0, 12);
  });

  it.each([
    [40, 140],
    [160, 220],
  ])('accepts the inclusive endpoints angle=%i and vertexAngle=%i', (angle, vertexAngle) => {
    const state = computeJuniorInscribedCentralAngle(angle, vertexAngle);
    expect(state.centralAngle).toBe(angle);
    expect(state.inscribedAngle).toBe(angle / 2);
    for (const point of [state.pointA, state.pointB, state.pointC]) {
      expect(Math.hypot(point.x, point.y)).toBeCloseTo(state.radius, 12);
    }
  });

  it('keeps a non-default radius and vertex on the major arc side', () => {
    const state = computeJuniorInscribedCentralAngle(135, 207.5, 7.25);
    expect(state.radius).toBe(7.25);
    expect(state.vertexAngle).toBe(207.5);
    expect(state.inscribedAngle).toBeCloseTo(67.5, 12);
    expect(Math.hypot(state.pointC.x, state.pointC.y)).toBeCloseTo(7.25, 12);
    expect(state.pointC.x).toBeLessThan(0);
  });

  it('is numerically stable at the limiting allowed angles', () => {
    for (const angle of [40, 80, 120, 160]) {
      for (const vertexAngle of [140, 180, 220]) {
        const state = computeJuniorInscribedCentralAngle(angle, vertexAngle, 1e6);
        expect(Number.isFinite(state.pointA.x)).toBe(true);
        expect(Number.isFinite(state.pointB.y)).toBe(true);
        expect(state.inscribedAngle).toBeCloseTo(state.centralAngle / 2, 12);
        expect(Math.hypot(state.pointA.x, state.pointA.y)).toBeCloseTo(1e6, 6);
      }
    }
  });

  it('independently recovers the inscribed angle from the drawn chord vectors', () => {
    for (const angle of [40, 80, 121, 160]) {
      for (const vertexAngle of [140, 153, 180, 207, 220]) {
        const { pointA: a, pointB: b, pointC: c, inscribedAngle } = computeJuniorInscribedCentralAngle(angle, vertexAngle);
        const u = { x: a.x - c.x, y: a.y - c.y };
        const v = { x: b.x - c.x, y: b.y - c.y };
        const dot = u.x * v.x + u.y * v.y;
        const cross = u.x * v.y - u.y * v.x;
        const measured = Math.atan2(Math.abs(cross), dot) * 180 / Math.PI;
        expect(measured).toBeCloseTo(inscribedAngle, 10);
      }
    }
  });

  it('rejects values outside the restricted teaching range and non-finite inputs', () => {
    for (const angle of [39.999, 0, 161, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => computeJuniorInscribedCentralAngle(angle, 180)).toThrow(RangeError);
    }
    for (const vertexAngle of [139.999, 0, 220.001, Number.NaN, Number.NEGATIVE_INFINITY]) {
      expect(() => computeJuniorInscribedCentralAngle(100, vertexAngle)).toThrow(RangeError);
    }
  });

  it('rejects a non-positive or non-finite radius', () => {
    for (const radius of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => computeJuniorInscribedCentralAngle(100, 180, radius)).toThrow(RangeError);
    }
  });
});
