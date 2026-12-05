import { describe, expect, it } from 'vitest';
import { twoFairCoinHeadsDistribution } from './twoFairCoinHeadsDistribution';

describe('两枚独立公平硬币正面次数分布模型', () => {
  it('列出四个互异且完整的有序组合，并为每个组合记录正确的正面次数', () => {
    const model = twoFairCoinHeadsDistribution();

    expect(model.sampleSpace).toHaveLength(4);
    expect(model.sampleSpace.map(({ id }) => id)).toEqual(['HH', 'HT', 'TH', 'TT']);
    expect(new Set(model.sampleSpace.map(({ id }) => id)).size).toBe(4);
    expect(model.sampleSpace).toEqual([
      { id: 'HH', heads: 2 },
      { id: 'HT', heads: 1 },
      { id: 'TH', heads: 1 },
      { id: 'TT', heads: 0 },
    ]);
  });

  it('边界正面次数只能是 0、1、2，且每个次数桶都由样本空间精确聚合', () => {
    const model = twoFairCoinHeadsDistribution();

    expect(model.outcomes.map(({ value }) => value)).toEqual([0, 1, 2]);
    expect(model.outcomes.every(({ value }) => value >= 0 && value <= 2)).toBe(true);
    expect(model.outcomes.map(({ favorableCount }) => favorableCount)).toEqual([1, 2, 1]);
    for (const outcome of model.outcomes) {
      expect(model.sampleSpace.filter(({ heads }) => heads === outcome.value)).toHaveLength(outcome.favorableCount);
    }
  });

  it('给出每个桶的精确概率分数和二项式标签 1/4、1/2、1/4', () => {
    const model = twoFairCoinHeadsDistribution();

    expect(model.outcomes.map(({ probability }) => probability)).toEqual([0.25, 0.5, 0.25]);
    expect(model.outcomes.map(({ probabilityLabel }) => probabilityLabel)).toEqual(['1/4', '1/2', '1/4']);
    expect(model.outcomes.map(({ binomialLabel }) => binomialLabel)).toEqual([
      '1 × (1/2)^2 = 1/4',
      '2 × (1/2)^2 = 1/2',
      '1 × (1/2)^2 = 1/4',
    ]);
  });

  it('在四个等可能有序结果的公平且独立前提下，概率总和恰好为 1', () => {
    const model = twoFairCoinHeadsDistribution();
    const firstToss = model.sampleSpace.map(({ id }) => id[0]);
    const secondToss = model.sampleSpace.map(({ id }) => id[1]);

    expect(model.totalOutcomeCount).toBe(4);
    expect(model.totalProbabilityLabel).toBe('1/4 + 1/2 + 1/4 = 1');
    expect(model.outcomes.reduce((sum, { probability }) => sum + probability, 0)).toBe(1);

    // 公平：每次投掷的 H/T 在四个等可能有序结果中各出现两次。
    expect(firstToss.filter((value) => value === 'H')).toHaveLength(2);
    expect(firstToss.filter((value) => value === 'T')).toHaveLength(2);
    expect(secondToss.filter((value) => value === 'H')).toHaveLength(2);
    expect(secondToss.filter((value) => value === 'T')).toHaveLength(2);

    // 独立：样本空间包含两个投掷结果的完整笛卡尔积 HH、HT、TH、TT。
    expect(new Set(model.sampleSpace.map(({ id }) => id))).toEqual(new Set(['HH', 'HT', 'TH', 'TT']));
  });
});
