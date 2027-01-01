import { describe, expect, it } from 'vitest';
import { estimateProbabilityFromRelativeFrequency } from './probabilityFromRelativeFrequency';

describe('estimateProbabilityFromRelativeFrequency', () => {
  it('uses one finite record count to show raw and simplified fraction, decimal, and percent', () => {
    expect(estimateProbabilityFromRelativeFrequency(6, 10)).toEqual({
      valid: true,
      m: 6,
      n: 10,
      value: 0.6,
      rawFractionLabel: '6/10',
      simplifiedFractionLabel: '3/5',
      decimalLabel: '0.6',
      percentLabel: '60%',
    });
  });

  it('marks rounded decimal and percentage displays as approximate', () => {
    expect(estimateProbabilityFromRelativeFrequency(1, 3)).toMatchObject({
      valid: true,
      rawFractionLabel: '1/3',
      simplifiedFractionLabel: '1/3',
      decimalLabel: '≈0.3333',
      percentLabel: '≈33.33%',
    });
  });

  it('accepts the zero-occurrence and all-occurrence edges without implying a true probability', () => {
    expect(estimateProbabilityFromRelativeFrequency(0, 8)).toMatchObject({
      valid: true,
      rawFractionLabel: '0/8',
      simplifiedFractionLabel: '0',
      decimalLabel: '0',
      percentLabel: '0%',
    });
    expect(estimateProbabilityFromRelativeFrequency(4, 4)).toMatchObject({
      valid: true,
      rawFractionLabel: '4/4',
      simplifiedFractionLabel: '1',
      decimalLabel: '1',
      percentLabel: '100%',
    });
  });

  it('rejects nonpositive or noninteger total counts', () => {
    expect(estimateProbabilityFromRelativeFrequency(0, 0)).toMatchObject({ valid: false, error: '试验总次数 n 必须是正整数。' });
    expect(estimateProbabilityFromRelativeFrequency(1, -2).valid).toBe(false);
    expect(estimateProbabilityFromRelativeFrequency(1, 2.5).valid).toBe(false);
    expect(estimateProbabilityFromRelativeFrequency(1, Number.NaN).valid).toBe(false);
  });

  it('rejects occurrence counts outside the integer interval 0≤m≤n', () => {
    expect(estimateProbabilityFromRelativeFrequency(-1, 5).valid).toBe(false);
    expect(estimateProbabilityFromRelativeFrequency(6, 5)).toMatchObject({ valid: false, error: '事件发生次数 m 必须是 0 到 n（当前 n=5）之间的整数。' });
    expect(estimateProbabilityFromRelativeFrequency(1.5, 5).valid).toBe(false);
    expect(estimateProbabilityFromRelativeFrequency(Number.NaN, 5).valid).toBe(false);
  });
});
