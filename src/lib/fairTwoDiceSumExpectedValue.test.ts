import { describe, expect, it } from 'vitest';
import { fairTwoSixSidedDiceSumExpectedValueModel } from './fairTwoDiceSumExpectedValue';

describe('两枚公平六面骰点数和的理论期望值', () => {
  it('复用36个有序结果并逐项生成11个概率加权贡献', () => {
    const model = fairTwoSixSidedDiceSumExpectedValueModel();
    expect(model.orderedPairs).toHaveLength(36);
    expect(new Set(model.orderedPairs.map(({ id }) => id)).size).toBe(36);
    expect(model.totalOutcomeCount).toBe(11);
    expect(model.totalOrderedOutcomeCount).toBe(36);
    expect(model.outcomes.map(({ sum }) => sum)).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(model.outcomes.map(({ favorableOutcomeCount }) => favorableOutcomeCount)).toEqual([1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]);
    expect(model.outcomes.map(({ probabilityLabel }) => probabilityLabel)).toEqual([
      '1/36', '1/18', '1/12', '1/9', '5/36', '1/6', '5/36', '1/9', '1/12', '1/18', '1/36',
    ]);
    expect(model.outcomes.map(({ weightedContributionNumerator }) => weightedContributionNumerator)).toEqual([2, 6, 12, 20, 30, 42, 40, 36, 30, 22, 12]);
    expect(model.outcomes.map(({ rawContributionLabel, contributionLabel }) => [rawContributionLabel, contributionLabel])).toEqual([
      ['2/36', '1/18'], ['6/36', '1/6'], ['12/36', '1/3'], ['20/36', '5/9'], ['30/36', '5/6'],
      ['42/36', '7/6'], ['40/36', '10/9'], ['36/36', '1'], ['30/36', '5/6'], ['22/36', '11/18'], ['12/36', '1/3'],
    ]);
  });

  it('加权贡献精确求和为252/36=7，并标明7确实是可取值但非必然单次结果', () => {
    const model = fairTwoSixSidedDiceSumExpectedValueModel();
    expect(model.outcomes.reduce((sum, outcome) => sum + outcome.weightedContributionNumerator, 0)).toBe(252);
    expect(model.expectedValueNumerator).toBe(252);
    expect(model.expectedValueDenominator).toBe(36);
    expect(model.expectedValue).toBe(7);
    expect(model.expectedValueLabel).toBe('252/36 = 7');
    expect(model.isExpectedValueSingleOutcome).toBe(true);
    expect(model.totalProbabilityLabel).toBe('36/36 = 1');
    expect(model.outcomes.at(-1)).toMatchObject({ cumulativeContributionNumerator: 252, cumulativeContributionLabel: '7' });
  });

  it('逐项累计期望从0到7，七点的概率质量为6/36', () => {
    const model = fairTwoSixSidedDiceSumExpectedValueModel();
    expect(model.outcomes.map(({ cumulativeContributionNumerator }) => cumulativeContributionNumerator)).toEqual([2, 8, 20, 40, 70, 112, 152, 188, 218, 240, 252]);
    expect(model.outcomes.find(({ sum }) => sum === 7)).toMatchObject({ favorableOutcomeCount: 6, probabilityLabel: '1/6', weightedContributionNumerator: 42, contributionLabel: '7/6' });
    expect(model.outcomes[0]).toMatchObject({ sum: 2, favorableOutcomeCount: 1, contributionLabel: '1/18' });
    expect(model.outcomes.at(-1)).toMatchObject({ sum: 12, favorableOutcomeCount: 1, contributionLabel: '1/3' });
  });
});
