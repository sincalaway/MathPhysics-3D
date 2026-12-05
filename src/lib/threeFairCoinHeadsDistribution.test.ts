import { describe, expect, it } from 'vitest';
import { threeFairCoinHeadsDistribution } from './threeFairCoinHeadsDistribution';

describe('三次独立公平抛硬币正面次数分布模型', () => {
  it('枚举八个互异有序结果并聚合正面次数', () => {
    const model = threeFairCoinHeadsDistribution();
    expect(model.sampleSpace).toHaveLength(8);
    expect(model.sampleSpace.map(({ id }) => id)).toEqual(['HHH', 'HHT', 'HTH', 'THH', 'HTT', 'THT', 'TTH', 'TTT']);
    expect(model.outcomes.map(({ favorableCount }) => favorableCount)).toEqual([1, 3, 3, 1]);
  });

  it('给出二项公式对应的精确概率', () => {
    const model = threeFairCoinHeadsDistribution();
    expect(model.outcomes.map(({ probability }) => probability)).toEqual([1 / 8, 3 / 8, 3 / 8, 1 / 8]);
    expect(model.outcomes.map(({ probabilityLabel }) => probabilityLabel)).toEqual(['1/8', '3/8', '3/8', '1/8']);
    expect(model.outcomes.map(({ binomialLabel }) => binomialLabel)).toEqual(['1 × (1/2)^3 = 1/8', '3 × (1/2)^3 = 3/8', '3 × (1/2)^3 = 3/8', '1 × (1/2)^3 = 1/8']);
    expect(model.outcomes.reduce((sum, outcome) => sum + outcome.probability, 0)).toBe(1);
  });
});
