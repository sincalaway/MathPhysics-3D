import { describe, expect, it } from 'vitest';
import { computeJuniorInverseProportionalFunction } from './juniorInverseProportionalFunction';

describe('junior inverse proportional function model', () => {
  it('computes positive k in quadrants I and III', () => {
    expect(computeJuniorInverseProportionalFunction(6, 3)).toMatchObject({ y: 2, pointLabel: '(3, 2)', quadrant: '第一象限', branch: 'I、III', checksPass: true });
    expect(computeJuniorInverseProportionalFunction(6, -3)).toMatchObject({ y: -2, quadrant: '第三象限', checksPass: true });
  });
  it('computes negative k in quadrants II and IV', () => {
    expect(computeJuniorInverseProportionalFunction(-6, 3)).toMatchObject({ y: -2, pointLabel: '(3, -2)', quadrant: '第四象限', branch: 'II、IV', checksPass: true });
    expect(computeJuniorInverseProportionalFunction(-6, -3)).toMatchObject({ y: 2, quadrant: '第二象限', checksPass: true });
  });
  it('checks every allowed integer k and x using exact rational arithmetic', () => {
    for (const k of [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]) {
      for (const x of [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]) {
        const state = computeJuniorInverseProportionalFunction(k, x);
        expect(state.checksPass).toBe(true);
        expect(state.y * x).toBeCloseTo(k, 12);
        expect(state.quadrant).toBe(k > 0 ? (x > 0 ? '第一象限' : '第三象限') : (x > 0 ? '第四象限' : '第二象限'));
      }
    }
  });
  it('shows an exact fraction and marks its decimal as approximate', () => {
    expect(computeJuniorInverseProportionalFunction(-2, 3).pointLabel).toBe('(3, -2/3 ≈ -0.666667)');
  });
  it('rejects zero and values outside the finite example range', () => {
    for (const values of [[0, 2], [2, 0], [7, 2], [2, 7], [-7, 2]]) {
      expect(() => computeJuniorInverseProportionalFunction(values[0], values[1])).toThrow(RangeError);
    }
  });
});
