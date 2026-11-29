import { describe, expect, it } from 'vitest';
import { calculateArithmeticMean } from './average';

describe('calculateArithmeticMean', () => {
  it('将同一单位数据的总和除以数据个数', () => {
    expect(calculateArithmeticMean([2, 4, 6, 8])).toBe(5);
    expect(calculateArithmeticMean([3, 6, 8, 13])).toBe(7.5);
  });

  it('处理全相同数据、单个数据和包含零的数据', () => {
    expect(calculateArithmeticMean([0, 0, 0, 0])).toBe(0);
    expect(calculateArithmeticMean([7])).toBe(7);
    expect(calculateArithmeticMean([0, 8, 12, 0])).toBe(5);
  });

  it('拒绝空数据、非有限值和溢出的总和', () => {
    expect(() => calculateArithmeticMean([])).toThrow(RangeError);
    expect(() => calculateArithmeticMean([1, Number.NaN])).toThrow(RangeError);
    expect(() => calculateArithmeticMean([1, Number.POSITIVE_INFINITY])).toThrow(RangeError);
    expect(() => calculateArithmeticMean([Number.MAX_VALUE, Number.MAX_VALUE])).toThrow(RangeError);
  });
});
