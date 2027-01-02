import { describe, expect, it } from 'vitest';
import { seniorRiemannSumsLinearArea } from './seniorRiemannSumsLinearArea';

describe('seniorRiemannSumsLinearArea', () => {
  it('computes the exact endpoint-sum formulas for n=1 and n=4', () => {
    expect(seniorRiemannSumsLinearArea(1)).toEqual({
      partitionCount: 1,
      deltaX: 2,
      leftSum: 0,
      rightSum: 4,
      gap: 4,
      exactArea: 2,
    });
    expect(seniorRiemannSumsLinearArea(4)).toEqual({
      partitionCount: 4,
      deltaX: 0.5,
      leftSum: 1.5,
      rightSum: 2.5,
      gap: 1,
      exactArea: 2,
    });
  });

  it('keeps the area between lower and upper sums and shrinks the gap as n grows', () => {
    const coarse = seniorRiemannSumsLinearArea(4);
    const fine = seniorRiemannSumsLinearArea(16);

    expect(coarse.leftSum).toBeLessThanOrEqual(coarse.exactArea);
    expect(coarse.exactArea).toBeLessThanOrEqual(coarse.rightSum);
    expect(coarse.gap).toBe(4 / 4);
    expect(fine.leftSum).toBe(1.875);
    expect(fine.rightSum).toBe(2.125);
    expect(fine.gap).toBe(0.25);
    expect(fine.gap).toBeLessThan(coarse.gap);
    expect(fine.leftSum).toBeGreaterThan(coarse.leftSum);
    expect(fine.rightSum).toBeLessThan(coarse.rightSum);
  });

  it('supports larger positive integer partitions without imposing the UI range', () => {
    const result = seniorRiemannSumsLinearArea(1000);
    expect(result.deltaX).toBe(0.002);
    expect(result.leftSum).toBeCloseTo(1.998, 12);
    expect(result.rightSum).toBeCloseTo(2.002, 12);
    expect(result.gap).toBeCloseTo(0.004, 12);
  });

  it.each([0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1])(
    'rejects invalid partition count %s',
    (partitionCount) => {
      expect(() => seniorRiemannSumsLinearArea(partitionCount)).toThrow(RangeError);
    },
  );
});
