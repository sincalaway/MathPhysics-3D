import { describe, expect, it } from 'vitest';
import { fairTwoSixSidedDiceSumDistribution } from './fairTwoDiceSumDistribution';

describe('两枚独立公平六面骰点数和的离散概率分布模型', () => {
  const model = fairTwoSixSidedDiceSumDistribution();

  it('枚举恰好 36 个互异有序结果，每个骰面各出现六次', () => {
    expect(model.orderedPairs).toHaveLength(36);
    expect(new Set(model.orderedPairs.map(({ id }) => id)).size).toBe(36);
    expect(model.orderedPairs.every(({ firstDie, secondDie, sum }) => firstDie >= 1 && firstDie <= 6 && secondDie >= 1 && secondDie <= 6 && sum === firstDie + secondDie)).toBe(true);
    for (const face of [1, 2, 3, 4, 5, 6]) {
      expect(model.orderedPairs.filter(({ firstDie }) => firstDie === face)).toHaveLength(6);
      expect(model.orderedPairs.filter(({ secondDie }) => secondDie === face)).toHaveLength(6);
    }
  });

  it('按和 2 至 12 精确聚合有序结果数和约分概率', () => {
    expect(model.outcomes.map(({ sum }) => sum)).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(model.outcomes.map(({ favorableOutcomeCount }) => favorableOutcomeCount)).toEqual([1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]);
    expect(model.outcomes.map(({ probabilityLabel }) => probabilityLabel)).toEqual(['1/36', '1/18', '1/12', '1/9', '5/36', '1/6', '5/36', '1/9', '1/12', '1/18', '1/36']);
    expect(model.outcomes.map(({ rawProbabilityLabel }) => rawProbabilityLabel)).toEqual(['1/36', '2/36', '3/36', '4/36', '5/36', '6/36', '5/36', '4/36', '3/36', '2/36', '1/36']);
  });

  it('每个概率均在 0 与 1 之间且 11 项概率质量恰好归一为 1', () => {
    expect(model.outcomes.every(({ probability }) => probability >= 0 && probability <= 1)).toBe(true);
    expect(model.totalOrderedOutcomeCount).toBe(36);
    expect(model.totalFavorableOutcomeCount).toBe(36);
    expect(model.totalProbabilityNumerator).toBe(36);
    expect(model.totalProbabilityDenominator).toBe(36);
    expect(model.totalProbability).toBe(1);
    expect(model.totalProbabilityLabel).toBe('36/36 = 1');
    expect(model.outcomes.reduce((total, { probability }) => total + probability, 0)).toBeCloseTo(1, 14);
  });

  it('点数和分布关于 7 对称，但 11 种和并非等概率', () => {
    for (let sum = 2; sum <= 12; sum += 1) {
      const left = model.outcomes[sum - 2];
      const right = model.outcomes[12 - sum];
      expect(left.favorableOutcomeCount).toBe(right.favorableOutcomeCount);
      expect(left.probability).toBe(right.probability);
    }
    expect(model.outcomes.find(({ sum }) => sum === 7)?.probabilityLabel).toBe('1/6');
    expect(model.outcomes.find(({ sum }) => sum === 2)?.probabilityLabel).toBe('1/36');
  });

  it('每个和的有利结果均与 6×6 矩阵中的实际有序对一致', () => {
    for (const outcome of model.outcomes) {
      expect(model.orderedPairs.filter(({ sum }) => sum === outcome.sum)).toHaveLength(outcome.favorableOutcomeCount);
      expect(outcome.favorableOutcomeCount).toBe(Math.min(outcome.sum - 1, 13 - outcome.sum));
    }
  });
});
