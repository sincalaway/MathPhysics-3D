import { describe, expect, it } from 'vitest';
import { hypergeometricUrnRedCountExpectedValueModel } from './hypergeometricUrnRedCountExpectedValue';

describe('3 红 2 蓝无放回抽 2 球的红球数期望值', () => {
  it('按概率加权和得到12/10=6/5=1.2，并与超几何均值公式一致', () => {
    const model = hypergeometricUrnRedCountExpectedValueModel();
    expect(model.totalOutcomeCount).toBe(10);
    expect(model.outcomes.map(({ value, favorableCount, probabilityLabel }) => [value, favorableCount, probabilityLabel])).toEqual([
      [0, 1, '1/10'], [1, 6, '6/10'], [2, 3, '3/10'],
    ]);
    expect(model.outcomes.map(({ weightedContributionNumerator, rawContributionLabel, contributionLabel }) => [weightedContributionNumerator, rawContributionLabel, contributionLabel])).toEqual([
      [0, '0/10', '0'], [6, '6/10', '3/5'], [6, '6/10', '3/5'],
    ]);
    expect(model.expectedValueNumerator).toBe(12);
    expect(model.expectedValueDenominator).toBe(10);
    expect(model.expectedValue).toBe(1.2);
    expect(model.expectedValueLabel).toBe('12/10 = 6/5 = 1.2');
    expect(model.directMeanLabel).toBe('nK/N = 2 × 3 / 5 = 6/5');
    expect(model.directMeanNumerator / model.directMeanDenominator).toBe(model.expectedValue);
  });

  it('逐项累积贡献且说明期望值不是单次抽取的红球数', () => {
    const model = hypergeometricUrnRedCountExpectedValueModel();
    expect(model.outcomes.map(({ cumulativeContributionNumerator, cumulativeContributionLabel }) => [cumulativeContributionNumerator, cumulativeContributionLabel])).toEqual([
      [0, '0'], [6, '3/5'], [12, '6/5'],
    ]);
    expect(model.isExpectedValuePossibleOutcome).toBe(false);
    expect(model.outcomes.map(({ value }) => value)).toEqual([0, 1, 2]);
  });
});
