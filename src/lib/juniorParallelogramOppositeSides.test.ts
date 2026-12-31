import { describe, expect, it } from 'vitest';
import { computeJuniorParallelogramOppositeSides } from './juniorParallelogramOppositeSides';

describe('computeJuniorParallelogramOppositeSides', () => {
  it('构造非退化平行四边形并给出两组相等的对边长度', () => {
    const state = computeJuniorParallelogramOppositeSides(5, 4, 1);

    expect(state.vertices).toEqual({
      A: { x: 0, y: 0 },
      B: { x: 5, y: 0 },
      C: { x: 6, y: 4 },
      D: { x: 1, y: 4 },
    });
    expect(state.diagonalBD).toBeCloseTo(Math.sqrt(32));
    expect(state.sideAB).toBe(5);
    expect(state.sideCD).toBe(state.sideAB);
    expect(state.sideAD).toBeCloseTo(Math.sqrt(17));
    expect(state.sideBC).toBe(state.sideAD);
  });

  it('垂直方向为正且斜切量可为负时仍保持平行四边形对边对应', () => {
    const state = computeJuniorParallelogramOppositeSides(3.5, 2.5, -1.25);
    expect(state.vertices.C.x - state.vertices.D.x).toBe(3.5);
    expect(state.vertices.B.x - state.vertices.A.x).toBe(3.5);
    expect(state.sideAB).toBe(state.sideCD);
    expect(state.sideAD).toBe(state.sideBC);
  });

  it.each([
    [0, 2, 1],
    [-1, 2, 1],
    [2, 0, 1],
    [2, -1, 1],
    [2, 3, Number.NaN],
    [Number.POSITIVE_INFINITY, 3, 1],
  ])('拒绝退化或非有限参数 %s, %s, %s', (width, height, shear) => {
    expect(() => computeJuniorParallelogramOppositeSides(width, height, shear)).toThrow(RangeError);
  });
});
