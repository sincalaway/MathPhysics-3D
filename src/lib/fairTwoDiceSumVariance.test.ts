import { describe, expect, it } from 'vitest';
import { fairTwoSixSidedDiceSumVarianceModel } from './fairTwoDiceSumVariance';

describe('两枚独立公平六面骰点数和的理论方差与标准差', () => {
  it('复用36个有序结果并按和2至12逐项生成平方离差贡献', () => {
    const model = fairTwoSixSidedDiceSumVarianceModel();

    expect(model.orderedPairs).toHaveLength(36);
    expect(new Set(model.orderedPairs.map(({ id }) => id)).size).toBe(36);
    expect(model.totalOutcomeCount).toBe(11);
    expect(model.totalOrderedOutcomeCount).toBe(36);
    expect(model.outcomes.map(({ sum }) => sum)).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(model.outcomes.map(({ deviation }) => deviation)).toEqual([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]);
    expect(model.outcomes.map(({ squaredDeviation }) => squaredDeviation)).toEqual([25, 16, 9, 4, 1, 0, 1, 4, 9, 16, 25]);
    expect(model.outcomes.map(({ weightedContributionNumerator }) => weightedContributionNumerator)).toEqual([25, 32, 27, 16, 5, 0, 5, 16, 27, 32, 25]);
    expect(model.outcomes.map(({ rawContributionLabel, contributionLabel }) => [rawContributionLabel, contributionLabel])).toEqual([
      ['25/36', '25/36'], ['32/36', '8/9'], ['27/36', '3/4'], ['16/36', '4/9'], ['5/36', '5/36'], ['0/36', '0'],
      ['5/36', '5/36'], ['16/36', '4/9'], ['27/36', '3/4'], ['32/36', '8/9'], ['25/36', '25/36'],
    ]);
  });

  it('逐项累计平方离差贡献严格从首项推进到210/36', () => {
    const model = fairTwoSixSidedDiceSumVarianceModel();

    expect(model.outcomes.map(({ cumulativeContributionNumerator }) => cumulativeContributionNumerator)).toEqual([25, 57, 84, 100, 105, 105, 110, 126, 153, 185, 210]);
    expect(model.outcomes.map(({ cumulativeContributionLabel }) => cumulativeContributionLabel)).toEqual([
      '25/36', '19/12', '7/3', '25/9', '35/12', '35/12', '55/18', '7/2', '17/4', '185/36', '35/6',
    ]);
    expect(model.outcomes[0]).toMatchObject({ sum: 2, favorableOutcomeCount: 1, weightedContributionNumerator: 25, cumulativeContributionNumerator: 25 });
    expect(model.outcomes.find(({ sum }) => sum === 7)).toMatchObject({ squaredDeviation: 0, weightedContributionNumerator: 0, cumulativeContributionNumerator: 105 });
    expect(model.outcomes.at(-1)).toMatchObject({ sum: 12, weightedContributionNumerator: 25, cumulativeContributionNumerator: 210, cumulativeContributionLabel: '35/6' });
  });

  it('精确得到方差35/6，并给出标准差平方根及数值', () => {
    const model = fairTwoSixSidedDiceSumVarianceModel();

    expect(model.varianceNumerator).toBe(210);
    expect(model.varianceDenominator).toBe(36);
    expect(model.reducedVarianceNumerator).toBe(35);
    expect(model.reducedVarianceDenominator).toBe(6);
    expect(model.variance).toBe(35 / 6);
    expect(model.varianceLabel).toBe('210/36 = 35/6');
    expect(model.standardDeviation).toBe(Math.sqrt(35 / 6));
    expect(model.standardDeviationLabel).toBe('√(35/6)');
    expect(model.totalProbabilityLabel).toBe('36/36 = 1');
  });

  it('方差贡献非负、关于7对称，且累计值单调不减', () => {
    const model = fairTwoSixSidedDiceSumVarianceModel();

    expect(model.outcomes.every(({ weightedContributionNumerator }) => weightedContributionNumerator >= 0)).toBe(true);
    for (let index = 0; index < model.outcomes.length; index += 1) {
      const left = model.outcomes[index];
      const right = model.outcomes.at(-(index + 1));
      expect(left.weightedContributionNumerator).toBe(right?.weightedContributionNumerator);
    }
    for (let index = 1; index < model.outcomes.length; index += 1) {
      expect(model.outcomes[index].cumulativeContributionNumerator).toBeGreaterThanOrEqual(model.outcomes[index - 1].cumulativeContributionNumerator);
    }
  });
});
