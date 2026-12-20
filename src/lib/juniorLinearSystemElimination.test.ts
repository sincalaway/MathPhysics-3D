import { describe, expect, it } from 'vitest';
import {
  computeJuniorLinearSystemElimination,
  getJuniorLinearSystemEliminationStep,
} from './juniorLinearSystemElimination';

describe('junior linear system elimination model', () => {
  it('computes and verifies the default integer solution from the multiplied equation', () => {
    const state = computeJuniorLinearSystemElimination(2, 2, 7, 6);
    expect(state.firstEquation).toBe('2x + y = 7');
    expect(state.secondEquation).toBe('x − 2y = 6');
    expect(state.multipliedFirstEquation).toBe('4x + 2y = 14');
    expect(state.eliminatedEquation).toBe('5x = 20');
    expect(state.x).toMatchObject({ numerator: 4, denominator: 1, label: '4' });
    expect(state.y).toMatchObject({ numerator: -1, denominator: 1, label: '−1' });
    expect(state.orderedPair).toBe('(4, −1)');
    expect(state.firstCheck).toContain('✓');
    expect(state.secondCheck).toContain('✓');
    expect(state.checksPass).toBe(true);
  });

  it('reduces non-integer solutions to exact rational labels', () => {
    const state = computeJuniorLinearSystemElimination(2, 2, 7, 5);
    expect(state.x).toMatchObject({ numerator: 19, denominator: 5, label: '19/5' });
    expect(state.y).toMatchObject({ numerator: -3, denominator: 5, label: '−3/5' });
    expect(state.orderedPair).toBe('(19/5, −3/5)');
    expect(state.checksPass).toBe(true);
  });

  it('verifies every parameter combination in the finite interactive range', () => {
    for (let a = 1; a <= 4; a += 1) {
      for (let k = 1; k <= 4; k += 1) {
        for (let u = -6; u <= 12; u += 1) {
          for (let v = -6; v <= 12; v += 1) {
            const state = computeJuniorLinearSystemElimination(a, k, u, v);
            expect(state.checksPass, `${a},${k},${u},${v}`).toBe(true);
          }
        }
      }
    }
  });

  it('rejects parameters outside its documented integer demonstration range', () => {
    const invalidParameters: Array<[number, number, number, number]> = [
      [0, 2, 7, 6],
      [5, 2, 7, 6],
      [2, 0, 7, 6],
      [2, 5, 7, 6],
      [2.5, 2, 7, 6],
      [2, 2, -7, 6],
      [2, 2, 7, 13],
    ];
    for (const parameters of invalidParameters) {
      expect(() => computeJuniorLinearSystemElimination(...parameters)).toThrow(RangeError);
    }
  });

  it('clamps progress and selects seven explanation steps', () => {
    expect(getJuniorLinearSystemEliminationStep(0)).toMatchObject({ index: 0, title: '原方程组', progress: 0 });
    expect(getJuniorLinearSystemEliminationStep(0.15)).toMatchObject({ index: 1, title: '倍乘第一式' });
    expect(getJuniorLinearSystemEliminationStep(0.3)).toMatchObject({ index: 2, title: '相加消元' });
    expect(getJuniorLinearSystemEliminationStep(1)).toMatchObject({ index: 6, title: '代回两式检验', progress: 1 });
    expect(getJuniorLinearSystemEliminationStep(-1).progress).toBe(0);
    expect(getJuniorLinearSystemEliminationStep(2).progress).toBe(1);
    expect(getJuniorLinearSystemEliminationStep(Number.NaN).index).toBe(0);
  });
});
