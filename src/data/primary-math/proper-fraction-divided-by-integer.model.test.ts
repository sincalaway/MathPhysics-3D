import { describe, expect, it } from 'vitest';
import {
  formatProperFractionDividedByIntegerResult,
  getProperFractionDividedByInteger,
} from './proper-fraction-divided-by-integer.model';

describe('getProperFractionDividedByInteger', () => {
  it.each([
    { numerator: 2, denominator: 3, divisor: 4, result: '2/12', pieces: 8 },
    { numerator: 1, denominator: 2, divisor: 3, result: '1/6', pieces: 3 },
    { numerator: 3, denominator: 4, divisor: 2, result: '3/8', pieces: 6 },
    { numerator: 7, denominator: 8, divisor: 6, result: '7/48', pieces: 42 },
    { numerator: 1, denominator: 8, divisor: 1, result: '1/8', pieces: 1 },
  ])('shares $numerator/$denominator equally among $divisor parts', ({ numerator, denominator, divisor, result, pieces }) => {
    const state = getProperFractionDividedByInteger(numerator, denominator, divisor);
    expect(state).not.toBeNull();
    expect(state?.totalSelectedSubparts).toBe(pieces);
    expect(state?.subpartsPerShare).toBe(numerator);
    expect(state && formatProperFractionDividedByIntegerResult(state)).toBe(result);
  });

  it.each([
    [0, 3, 2],
    [-1, 3, 2],
    [3, 3, 2],
    [1, 1, 2],
    [1, 9, 2],
    [1, 3, 0],
    [1, 3, -1],
    [1, 3, 7],
    [1.5, 3, 2],
    [1, 3.5, 2],
    [1, 3, 2.5],
    [1e12, 3, 2],
    [1, 3, 1e12],
    [Number.NaN, 3, 2],
    [1, Number.POSITIVE_INFINITY, 2],
  ])('rejects invalid or out-of-control input %j', (numerator, denominator, divisor) => {
    expect(getProperFractionDividedByInteger(numerator, denominator, divisor)).toBeNull();
  });
});
