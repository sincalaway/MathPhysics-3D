import { describe, expect, it } from 'vitest';
import { threeFairCoinHeadsExpectedValueModel } from './threeFairCoinHeadsExpectedValue';

describe('三次独立公平抛硬币正面次数期望模型', () => {
  it('复用固定分布并逐项计算四个精确期望贡献', () => {
    const model = threeFairCoinHeadsExpectedValueModel();
    expect(model.sampleSpace).toHaveLength(8);
    expect(model.outcomes.map(({ value, favorableCount, probabilityLabel, contributionLabel, cumulativeRawContributionLabel }) => ({
      value,
      favorableCount,
      probabilityLabel,
      contributionLabel,
      cumulativeRawContributionLabel,
    }))).toEqual([
      { value: 0, favorableCount: 1, probabilityLabel: '1/8', contributionLabel: '0', cumulativeRawContributionLabel: '0/8' },
      { value: 1, favorableCount: 3, probabilityLabel: '3/8', contributionLabel: '3/8', cumulativeRawContributionLabel: '3/8' },
      { value: 2, favorableCount: 3, probabilityLabel: '3/8', contributionLabel: '3/4', cumulativeRawContributionLabel: '9/8' },
      { value: 3, favorableCount: 1, probabilityLabel: '1/8', contributionLabel: '3/8', cumulativeRawContributionLabel: '12/8' },
    ]);
  });

  it('精确得到 12/8=3/2=1.5，并与固定二项均值 np 一致', () => {
    const model = threeFairCoinHeadsExpectedValueModel();
    expect(model.totalContributionNumerator).toBe(12);
    expect(model.expectedValueNumerator).toBe(3);
    expect(model.expectedValueDenominator).toBe(2);
    expect(model.expectedValue).toBe(1.5);
    expect(model.expectedValueRawLabel).toBe('12/8');
    expect(model.expectedValueLabel).toBe('12/8 = 3/2 = 1.5');
    expect(model.binomialExpectedValueLabel).toBe('3 × 1/2 = 3/2');
    expect(model.isExpectedValueSingleOutcome).toBe(false);
  });
});
