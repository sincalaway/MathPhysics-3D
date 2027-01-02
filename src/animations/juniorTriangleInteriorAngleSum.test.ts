import { describe, expect, it } from 'vitest';
import { getTriangleInteriorAngles, getTriangleVertices } from './juniorTriangleInteriorAngleSum';

describe('triangle interior-angle-sum geometry model', () => {
  it('computes the third interior angle so the sum is exactly 180 degrees', () => {
    expect(getTriangleInteriorAngles(50, 60)).toEqual({ alpha: 50, beta: 60, gamma: 70 });
    expect(getTriangleInteriorAngles(30, 30)?.gamma).toBe(120);
    expect(getTriangleInteriorAngles(90, 60)?.gamma).toBe(30);
  });

  it.each([
    [0, 60],
    [50, 0],
    [-1, 40],
    [40, -1],
    [90, 90],
    [Number.NaN, 60],
    [50, Number.POSITIVE_INFINITY],
  ])('rejects invalid or degenerate angle pair α=%s°, β=%s°', (alpha, beta) => {
    expect(getTriangleInteriorAngles(alpha, beta)).toBeNull();
  });

  it.each([
    [30, 30],
    [30, 60],
    [50, 60],
    [90, 60],
  ])('builds finite vertices for a valid triangle with α=%s°, β=%s°', (alpha, beta) => {
    const vertices = getTriangleVertices(alpha, beta);
    expect(vertices).not.toBeNull();
    expect(vertices?.a).toEqual({ x: 95, y: 330 });
    expect(vertices?.b).toEqual({ x: 485, y: 330 });
    expect(vertices?.c.x).toBeGreaterThanOrEqual(95 - 1e-9);
    expect(vertices?.c.x).toBeLessThanOrEqual(485 + 1e-9);
    expect(vertices?.c.y).toBeLessThan(330);
    expect(Object.values(vertices?.c ?? {}).every(Number.isFinite)).toBe(true);
  });

  it.each([
    [100, 40, 'left'],
    [40, 100, 'right'],
  ])('supports a valid triangle with an obtuse base angle α=%s°, β=%s°', (alpha, beta, side) => {
    const vertices = getTriangleVertices(alpha, beta);
    expect(vertices).not.toBeNull();
    if (side === 'left') expect(vertices!.c.x).toBeLessThan(vertices!.a.x);
    if (side === 'right') expect(vertices!.c.x).toBeGreaterThan(vertices!.b.x);
    expect(vertices!.c.y).toBeLessThan(vertices!.a.y);
  });

  it('rejects nonpositive bases, malformed origins, and invalid angle geometry', () => {
    expect(getTriangleVertices(50, 60, 0)).toBeNull();
    expect(getTriangleVertices(50, 60, 390, { x: Number.NaN, y: 330 })).toBeNull();
    expect(getTriangleVertices(90, 90)).toBeNull();
  });
});
