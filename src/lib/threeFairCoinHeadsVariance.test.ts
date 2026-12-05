import { describe, expect, it } from 'vitest';
import { threeFairCoinHeadsVarianceModel } from './threeFairCoinHeadsVariance';

describe('固定三次独立公平抛硬币的正面次数理论方差与标准差', () => {
  it('沿用八个等可能结果与 1/8、3/8、3/8、1/8 分布，均值为 3/2', () => {
    const model = threeFairCoinHeadsVarianceModel();
    expect(model.sampleSpace.map(({ id }) => id)).toEqual(['HHH', 'HHT', 'HTH', 'THH', 'HTT', 'THT', 'TTH', 'TTT']);
    expect(model.outcomes.map(({ value, favorableCount, probabilityLabel }) => [value, favorableCount, probabilityLabel])).toEqual([
      [0, 1, '1/8'], [1, 3, '3/8'], [2, 3, '3/8'], [3, 1, '1/8'],
    ]);
    expect(model.mean).toBe(1.5);
    expect(model.meanLabel).toBe('3/2');
    expect(model.isMeanPossibleOutcome).toBe(false);
  });

  it('按均值 3/2 逐项得到对称平方离差贡献 9/32、3/32、3/32、9/32', () => {
    const model = threeFairCoinHeadsVarianceModel();
    expect(model.outcomes.map(({ deviationLabel, squaredDeviationLabel, rawVarianceContributionLabel, varianceContributionLabel }) => [
      deviationLabel, squaredDeviationLabel, rawVarianceContributionLabel, varianceContributionLabel,
    ])).toEqual([
      ['0 − 3/2 = −3/2', '9/4', '9/32', '9/32'],
      ['1 − 3/2 = −1/2', '1/4', '3/32', '3/32'],
      ['2 − 3/2 = 1/2', '1/4', '3/32', '3/32'],
      ['3 − 3/2 = 3/2', '9/4', '9/32', '9/32'],
    ]);
    expect(model.outcomes.map(({ cumulativeVarianceContributionNumerator, cumulativeVarianceContributionLabel }) => [
      cumulativeVarianceContributionNumerator, cumulativeVarianceContributionLabel,
    ])).toEqual([[9, '9/32'], [12, '3/8'], [15, '15/32'], [24, '3/4']]);
  });

  it('得到理论方差 3/4、二项公式交叉核对与标准差 √3/2', () => {
    const model = threeFairCoinHeadsVarianceModel();
    expect(model.outcomes.reduce((sum, outcome) => sum + outcome.probability, 0)).toBe(1);
    expect(model.totalVarianceContributionRawLabel).toBe('24/32');
    expect(model.varianceLabel).toBe('24/32 = 3/4 = 0.75');
    expect(model.binomialVarianceLabel).toBe('3 × 1/2 × 1/2 = 3/4');
    expect(model.variance).toBe(0.75);
    expect(model.standardDeviation).toBeCloseTo(Math.sqrt(3) / 2, 12);
    expect(model.standardDeviationLabel).toBe('√(3/4) = √3/2 ≈ 0.8660');
    expect(model.isStandardDeviationPossibleOutcome).toBe(false);
  });
});
