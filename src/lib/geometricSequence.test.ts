import { describe, expect, it } from 'vitest';
import { boundedGeometricSequence, geometricSequence, geometricTerm } from './geometricSequence';

describe('geometric sequence model', () => {
  it('calculates the bounded finite sequence model', () => {
    expect(geometricTerm(3, 2, 6)).toBe(96);
    expect(geometricSequence(3, 2, 6)).toEqual([3, 6, 12, 24, 48, 96]);
    expect(geometricSequence(8, 0.5, 4)).toEqual([8, 4, 2, 1]);
    expect(geometricSequence(5, 1, 3)).toEqual([5, 5, 5]);
  });
  it('rejects invalid mathematical inputs', () => {
    expect(() => geometricTerm(0, 2, 1)).toThrow(RangeError);
    expect(() => geometricTerm(1, 0, 1)).toThrow(RangeError);
    expect(() => geometricTerm(1, 2, 0)).toThrow(RangeError);
    expect(() => geometricSequence(1, 2, 2.5)).toThrow(RangeError);
    expect(() => geometricSequence(1, 2, 9)).toThrow(RangeError);
    expect(() => geometricTerm(1, -2, 1)).toThrow(RangeError);
    expect(() => geometricTerm(Number.NaN, 2, 1)).toThrow(RangeError);
    expect(() => geometricTerm(Number.MAX_VALUE, 3, 2)).toThrow(RangeError);
  });
  it('clamps finite visual inputs to the agreed interaction bounds', () => {
    expect(boundedGeometricSequence(-4, 9, 20)).toEqual([1, 3, 9, 27, 81, 243, 729, 2187]);
    expect(boundedGeometricSequence(3, 0.5, 1)).toEqual([3]);
    expect(() => boundedGeometricSequence(Number.POSITIVE_INFINITY, 2, 6)).toThrow(RangeError);
  });
});
