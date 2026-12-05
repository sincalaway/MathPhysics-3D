import { describe, expect, it } from 'vitest';
import { twoFairCoinHeadsVarianceModel } from './twoFairCoinHeadsVariance';

describe('固定两次独立公平抛硬币的正面次数方差与标准差', () => {
  it('沿用四个等可能有序结果及 1/4、1/2、1/4 分布', () => {
    const model = twoFairCoinHeadsVarianceModel();
    expect(model.sampleSpace.map(({ id }) => id)).toEqual(['HH', 'HT', 'TH', 'TT']);
    expect(model.outcomes.map(({ value, favorableCount, probabilityLabel }) => [value, favorableCount, probabilityLabel])).toEqual([
      [0, 1, '1/4'], [1, 2, '1/2'], [2, 1, '1/4'],
    ]);
    expect(model.mean).toBe(1);
    expect(model.meanLabel).toBe('1');
  });

  it('逐项计算平方离差贡献 1/4、0、1/4 并得到累计值', () => {
    const model = twoFairCoinHeadsVarianceModel();
    expect(model.outcomes.map(({ deviationLabel, squaredDeviationLabel, rawVarianceContributionLabel, varianceContributionLabel }) => [
      deviationLabel, squaredDeviationLabel, rawVarianceContributionLabel, varianceContributionLabel,
    ])).toEqual([
      ['0 − 1 = −1', '1', '1/4', '1/4'],
      ['1 − 1 = 0', '0', '0/4', '0'],
      ['2 − 1 = 1', '1', '1/4', '1/4'],
    ]);
    expect(model.outcomes.map(({ cumulativeVarianceContributionNumerator, cumulativeVarianceContributionLabel }) => [
      cumulativeVarianceContributionNumerator, cumulativeVarianceContributionLabel,
    ])).toEqual([[1, '1/4'], [1, '1/4'], [2, '1/2']]);
  });

  it('精确得到方差 1/2、二项公式核对与标准差 √2/2', () => {
    const model = twoFairCoinHeadsVarianceModel();
    expect(model.outcomes.reduce((sum, outcome) => sum + outcome.probability, 0)).toBe(1);
    expect(model.totalVarianceContributionRawLabel).toBe('2/4');
    expect(model.varianceLabel).toBe('2/4 = 1/2 = 0.5');
    expect(model.binomialVarianceLabel).toBe('2 × 1/2 × 1/2 = 1/2');
    expect(model.variance).toBe(0.5);
    expect(model.standardDeviation).toBeCloseTo(Math.sqrt(2) / 2, 12);
    expect(model.standardDeviationLabel).toBe('√(1/2) = √2/2 ≈ 0.7071');
    expect(model.isStandardDeviationPossibleOutcome).toBe(false);
  });
});
