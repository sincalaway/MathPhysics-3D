import { describe, expect, it } from 'vitest';
import { computeJuniorSimilarTriangleProportions } from './juniorSimilarTriangleProportions';

describe('computeJuniorSimilarTriangleProportions', () => {
  it('uses ordered corresponding sides and solves the default unknown exactly', () => {
    const state = computeJuniorSimilarTriangleProportions(3);
    expect(state).toMatchObject({
      scaleValue: 1.5,
      scaleLabel: '3/2',
      smallSides: { ab: 4, bc: 3, ac: 5 },
      largeSides: { de: 6, ef: 4.5, df: 7.5 },
      largeSideLabels: { de: '6', ef: '4.5', df: '7.5' },
      ratioEquation: '4/6 = 3/x',
      crossMultiplication: '4x = 18',
      solution: 'x = 4.5 cm',
      x: 4.5,
      xLabel: '4.5',
      checksPass: true,
    });
  });

  it('keeps all three side-pair ratios equal for each finite positive scale example', () => {
    for (const numerator of [1, 2, 3, 4]) {
      const state = computeJuniorSimilarTriangleProportions(numerator);
      expect(state.scaleLabel).toBe(['1/2', '1', '3/2', '2'][numerator - 1]);
      expect(state.checksPass).toBe(true);
      expect(state.smallSides.ab * state.largeSides.ef).toBe(state.largeSides.de * state.smallSides.bc);
      expect(state.smallSides.ab * state.largeSides.df).toBe(state.largeSides.de * state.smallSides.ac);
      expect(state.smallSides.bc * state.largeSides.df).toBe(state.largeSides.ef * state.smallSides.ac);
    }
  });

  it.each([0, 5, 1.5, Number.NaN, Number.POSITIVE_INFINITY])('rejects unsupported scale numerator %s', (value) => {
    expect(() => computeJuniorSimilarTriangleProportions(value)).toThrow(RangeError);
  });
});
