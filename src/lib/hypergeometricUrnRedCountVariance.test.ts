import { describe, expect, it } from 'vitest';
import { hypergeometricUrnRedCountVarianceModel } from './hypergeometricUrnRedCountVariance';

describe('固定 3 红 2 蓝无放回抽 2 球的红球数方差与标准差', () => {
  it('沿用十个等可能球对及固定的 1/10、6/10、3/10 分布', () => {
    const model = hypergeometricUrnRedCountVarianceModel();
    expect(model.sampleSpace).toHaveLength(10);
    expect(model.outcomes.map(({ value, favorableCount, probabilityLabel }) => [value, favorableCount, probabilityLabel])).toEqual([
      [0, 1, '1/10'], [1, 6, '6/10'], [2, 3, '3/10'],
    ]);
    expect(model.expectedValue).toBe(1.2);
    expect(model.expectedValueLabel).toBe('6/5');
  });

  it('逐项计算平方离差和概率权重，得到 36/250、6/250、48/250', () => {
    const model = hypergeometricUrnRedCountVarianceModel();
    expect(model.outcomes.map(({ deviationLabel, squaredDeviationLabel, rawVarianceContributionLabel, varianceContributionLabel }) => [
      deviationLabel, squaredDeviationLabel, rawVarianceContributionLabel, varianceContributionLabel,
    ])).toEqual([
      ['0 − 6/5 = −6/5', '36/25', '36/250', '18/125'],
      ['1 − 6/5 = −1/5', '1/25', '6/250', '3/125'],
      ['2 − 6/5 = 4/5', '16/25', '48/250', '24/125'],
    ]);
  });

  it('精确相加得到方差 9/25=0.36 和标准差 3/5=0.6', () => {
    const model = hypergeometricUrnRedCountVarianceModel();
    expect(model.outcomes.reduce((total, outcome) => total + outcome.probability, 0)).toBe(1);
    expect(model.outcomes.map(({ cumulativeVarianceContributionNumerator, cumulativeVarianceContributionLabel }) => [
      cumulativeVarianceContributionNumerator, cumulativeVarianceContributionLabel,
    ])).toEqual([[36, '18/125'], [42, '21/125'], [90, '9/25']]);
    expect(model.totalVarianceContributionRawLabel).toBe('90/250');
    expect(model.varianceNumerator).toBe(9);
    expect(model.varianceDenominator).toBe(25);
    expect(model.variance).toBe(0.36);
    expect(model.varianceLabel).toBe('90/250 = 9/25 = 0.36');
    expect(model.standardDeviation).toBe(0.6);
    expect(model.standardDeviationFraction).toBe('3/5');
    expect(model.standardDeviationLabel).toBe('√(9/25) = 3/5 = 0.6');
    expect(model.isStandardDeviationPossibleOutcome).toBe(false);
    expect(model.outcomes.map(({ value }) => value)).toEqual([0, 1, 2]);
  });
});
