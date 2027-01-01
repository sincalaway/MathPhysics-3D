import { describe, expect, it } from 'vitest';
import { calculateScaledPictograph } from './scaledPictograph';

describe('scaled pictograph model', () => {
  it('uses four fixed categories and reads the legend unit before calculating totals', () => {
    const result = calculateScaledPictograph({});
    expect(result.keyUnit).toBe(2);
    expect(result.categories.map(({ label, symbolCount, value }) => [label, symbolCount, value])).toEqual([
      ['苹果', 3, 6],
      ['香蕉', 5, 10],
      ['橙子', 2, 4],
      ['梨', 4, 8],
    ]);
    expect(result.mostCategories).toEqual(['香蕉']);
    expect(result.leastCategories).toEqual(['橙子']);
    expect(result.difference).toBe(6);
  });

  it('scales every complete symbol by the same adjustable integer unit', () => {
    const result = calculateScaledPictograph({ keyUnit: 5 });
    expect(result.categories.map((category) => category.value)).toEqual([15, 25, 10, 20]);
    expect(result.difference).toBe(15);
    expect(result.categories.map((category) => category.symbolCount)).toEqual([3, 5, 2, 4]);
  });

  it('rounds and bounds the legend unit while using the default for non-finite input', () => {
    expect(calculateScaledPictograph({ keyUnit: 0 }).keyUnit).toBe(1);
    expect(calculateScaledPictograph({ keyUnit: 8 }).keyUnit).toBe(5);
    expect(calculateScaledPictograph({ keyUnit: 3.6 }).keyUnit).toBe(4);
    expect(calculateScaledPictograph({ keyUnit: Number.NaN }).keyUnit).toBe(2);
    expect(calculateScaledPictograph({ keyUnit: Number.POSITIVE_INFINITY }).keyUnit).toBe(2);
  });
});
