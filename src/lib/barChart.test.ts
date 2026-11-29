import { describe, expect, it } from 'vitest';
import { calculateSimpleBarChart, findLargestBarChartCategories } from './barChart';

describe('simple bar chart model', () => {
  it('uses four same-unit categories and identifies the largest category', () => {
    const categories = calculateSimpleBarChart({});
    expect(categories.map(({ label, value }) => [label, value])).toEqual([
      ['苹果', 6],
      ['香蕉', 4],
      ['橙子', 8],
      ['梨', 2],
    ]);
    expect(findLargestBarChartCategories(categories)).toEqual(['橙子']);
  });

  it('keeps zero-frequency categories and accepts the chart endpoints', () => {
    const categories = calculateSimpleBarChart({ appleCount: 20, bananaCount: 0, orangeCount: 0, pearCount: 0 });
    expect(categories.map((category) => category.value)).toEqual([20, 0, 0, 0]);
    expect(findLargestBarChartCategories(categories)).toEqual(['苹果']);
  });

  it('rounds and bounds animation inputs while falling back for non-finite values', () => {
    const categories = calculateSimpleBarChart({
      appleCount: -4,
      bananaCount: 20.7,
      orangeCount: Number.NaN,
      pearCount: 3.6,
    });
    expect(categories.map((category) => category.value)).toEqual([0, 20, 8, 4]);
  });

  it('reports tied maxima, including the all-zero case', () => {
    const tied = calculateSimpleBarChart({ appleCount: 3, bananaCount: 8, orangeCount: 8, pearCount: 1 });
    expect(findLargestBarChartCategories(tied)).toEqual(['香蕉', '橙子']);
    const allZero = calculateSimpleBarChart({ appleCount: 0, bananaCount: 0, orangeCount: 0, pearCount: 0 });
    expect(findLargestBarChartCategories(allZero)).toEqual(['苹果', '香蕉', '橙子', '梨']);
    expect(findLargestBarChartCategories([])).toEqual([]);
  });
});
