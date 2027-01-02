import { describe, expect, it } from 'vitest';
import {
  calculatePrimaryFrequencyTable,
  PRIMARY_FREQUENCY_TABLE_MODEL,
  PRIMARY_FREQUENCY_TABLE_RECORDS,
} from './primaryFrequencyTable';

describe('fixed integer frequency table', () => {
  it('counts each distinct value in ascending order and verifies the frequency total', () => {
    expect(PRIMARY_FREQUENCY_TABLE_MODEL).toMatchObject({
      observations: [2, 1, 3, 2, 4, 1, 5, 3, 2, 4, 1, 2, 5, 3, 4],
      rows: [
        { value: 1, frequency: 3 },
        { value: 2, frequency: 4 },
        { value: 3, frequency: 3 },
        { value: 4, frequency: 3 },
        { value: 5, frequency: 2 },
      ],
      recordCount: 15,
      frequencyTotal: 15,
    });
    expect(PRIMARY_FREQUENCY_TABLE_MODEL.frequencyTotal)
      .toBe(PRIMARY_FREQUENCY_TABLE_MODEL.recordCount);
  });

  it('retains repeated records and does not mutate caller-owned input', () => {
    const input = [8, 3, 3, 1, 8, 8];
    const model = calculatePrimaryFrequencyTable(input);
    expect(model?.rows).toEqual([
      { value: 1, frequency: 1 },
      { value: 3, frequency: 2 },
      { value: 8, frequency: 3 },
    ]);
    expect(model?.recordCount).toBe(6);
    expect(model?.frequencyTotal).toBe(6);
    expect(input).toEqual([8, 3, 3, 1, 8, 8]);
  });

  it.each([
    { input: [] as number[] },
    { input: [1, 1.5] },
    { input: [1, Number.NaN] },
    { input: [1, Number.POSITIVE_INFINITY] },
    { input: [1, Number.MAX_SAFE_INTEGER + 1] },
  ])('rejects empty or non-safe-integer records $input', ({ input }) => {
    expect(calculatePrimaryFrequencyTable(input)).toBeNull();
  });

  it('keeps the documented sample fixed and integer-valued', () => {
    expect(PRIMARY_FREQUENCY_TABLE_RECORDS).toHaveLength(15);
    expect(PRIMARY_FREQUENCY_TABLE_RECORDS.every(Number.isSafeInteger)).toBe(true);
  });
});
