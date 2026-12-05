import { describe, expect, it } from 'vitest';
import { fairDieAtLeastProbability } from './classicalProbability';

describe('公平六面骰的古典概率', () => {
  it('按等可能样本空间计数并化为既约分数', () => {
    expect(fairDieAtLeastProbability(5)).toMatchObject({
      threshold: 5,
      sampleSpace: [1, 2, 3, 4, 5, 6],
      eventOutcomes: [5, 6],
      favorableCount: 2,
      totalCount: 6,
      probability: 1 / 3,
      reducedFraction: '1/3',
    });
    expect(fairDieAtLeastProbability(4)).toMatchObject({
      eventOutcomes: [4, 5, 6],
      favorableCount: 3,
      probability: 0.5,
      reducedFraction: '1/2',
    });
  });

  it('两个阈值端点分别对应必然事件和单个有利结果', () => {
    expect(fairDieAtLeastProbability(1)).toMatchObject({ eventOutcomes: [1, 2, 3, 4, 5, 6], probability: 1, reducedFraction: '1/1' });
    expect(fairDieAtLeastProbability(6)).toMatchObject({ eventOutcomes: [6], probability: 1 / 6, reducedFraction: '1/6' });
  });

  it.each([0, 7, 1.5, Number.NaN, Number.POSITIVE_INFINITY])('拒绝非法阈值 %s', (threshold) => {
    expect(() => fairDieAtLeastProbability(threshold)).toThrow(RangeError);
  });
});
