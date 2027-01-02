import { describe, expect, it } from 'vitest';
import {
  buildPrimaryStemAndLeafModel,
  PRIMARY_STEM_AND_LEAF_MODEL,
  PRIMARY_STEM_AND_LEAF_OBSERVATIONS,
} from './primaryStemAndLeaf';

describe('fixed two-digit integer stem-and-leaf model', () => {
  it('groups all fixed records by tens digit and sorts each ones-digit leaf row', () => {
    expect(PRIMARY_STEM_AND_LEAF_MODEL.sortedObservations).toEqual([
      12, 13, 15, 18, 18, 21, 22, 23, 24, 25, 27, 29,
      31, 35, 35, 38, 42, 44, 47, 49,
    ]);
    expect(PRIMARY_STEM_AND_LEAF_MODEL.rows).toEqual([
      { stem: 1, leavesInRecordOrder: [2, 8, 5, 8, 3], sortedLeaves: [2, 3, 5, 8, 8] },
      { stem: 2, leavesInRecordOrder: [7, 3, 4, 1, 9, 2, 5], sortedLeaves: [1, 2, 3, 4, 5, 7, 9] },
      { stem: 3, leavesInRecordOrder: [5, 1, 8, 5], sortedLeaves: [1, 5, 5, 8] },
      { stem: 4, leavesInRecordOrder: [2, 9, 4, 7], sortedLeaves: [2, 4, 7, 9] },
    ]);
    expect(PRIMARY_STEM_AND_LEAF_MODEL.recordCount).toBe(20);
    expect(PRIMARY_STEM_AND_LEAF_MODEL.rows.reduce((count, row) => count + row.sortedLeaves.length, 0)).toBe(20);
    expect(PRIMARY_STEM_AND_LEAF_OBSERVATIONS).toHaveLength(20);
  });

  it('keeps duplicate leaves as separate observations and orders stems numerically', () => {
    const model = buildPrimaryStemAndLeafModel([99, 12, 99, 10, 29]);
    expect(model?.rows).toEqual([
      { stem: 1, leavesInRecordOrder: [2, 0], sortedLeaves: [0, 2] },
      { stem: 2, leavesInRecordOrder: [9], sortedLeaves: [9] },
      { stem: 9, leavesInRecordOrder: [9, 9], sortedLeaves: [9, 9] },
    ]);
    expect(model?.recordCount).toBe(5);
  });

  it.each([
    { label: 'empty records', observations: [] },
    { label: 'one-digit integer', observations: [9] },
    { label: 'three-digit integer', observations: [100] },
    { label: 'fractional value', observations: [12.5] },
    { label: 'NaN', observations: [Number.NaN] },
    { label: 'infinite value', observations: [Number.POSITIVE_INFINITY] },
  ])('rejects invalid observations ($label)', ({ observations }) => {
    expect(buildPrimaryStemAndLeafModel(observations)).toBeNull();
  });
});
