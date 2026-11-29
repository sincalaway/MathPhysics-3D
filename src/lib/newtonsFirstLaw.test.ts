import { describe, expect, it } from 'vitest';
import { newtonsFirstLawState } from './newtonsFirstLaw';

describe('newtonsFirstLawState', () => {
  it('balanced horizontal forces preserve a nonzero signed velocity', () => {
    expect(newtonsFirstLawState(20, 20, 2)).toEqual({
      forceLeftN: 20,
      forceRightN: 20,
      netForceN: 0,
      initialVelocityMS: 2,
      isBalanced: true,
      velocityRemainsMS: 2,
    });
    expect(newtonsFirstLawState(15, 15, -3).velocityRemainsMS).toBe(-3);
  });

  it('zero initial velocity remains at rest when net force is zero', () => {
    const state = newtonsFirstLawState(0, 0, 0);
    expect(state.isBalanced).toBe(true);
    expect(state.velocityRemainsMS).toBe(0);
  });

  it('computes the signed horizontal resultant but makes no later-velocity prediction when unbalanced', () => {
    expect(newtonsFirstLawState(10, 40, 2)).toMatchObject({ netForceN: 30, isBalanced: false, velocityRemainsMS: null });
    expect(newtonsFirstLawState(50, 0, -5)).toMatchObject({ netForceN: -50, isBalanced: false, velocityRemainsMS: null });
  });

  it('accepts displayed force and velocity endpoints', () => {
    expect(newtonsFirstLawState(50, 50, -5)).toMatchObject({ netForceN: 0, velocityRemainsMS: -5 });
    expect(newtonsFirstLawState(0, 0, 5)).toMatchObject({ netForceN: 0, velocityRemainsMS: 5 });
  });

  it.each([
    [Number.NaN, 20, 0],
    [20, Number.POSITIVE_INFINITY, 0],
    [-1, 20, 0],
    [20, 51, 0],
    [20, 20, Number.NaN],
    [20, 20, -5.1],
    [20, 20, 5.1],
  ])('rejects invalid input (%s, %s, %s)', (left, right, velocity) => {
    expect(() => newtonsFirstLawState(left, right, velocity)).toThrow(RangeError);
  });
});
