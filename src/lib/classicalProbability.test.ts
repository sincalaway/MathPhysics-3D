import { describe, expect, it } from 'vitest';
import { fairDieAtLeastProbability, fairDieComplementProbability } from './classicalProbability';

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

  it.each([
    [1, [], [1, 2, 3, 4, 5, 6], '0/1'],
    [2, [1], [2, 3, 4, 5, 6], '1/6'],
    [3, [1, 2], [3, 4, 5, 6], '1/3'],
    [4, [1, 2, 3], [4, 5, 6], '1/2'],
    [5, [1, 2, 3, 4], [5, 6], '2/3'],
    [6, [1, 2, 3, 4, 5], [6], '5/6'],
  ])('阈值 k=%s 时 A 与 Aᶜ 划分样本空间并满足补事件规则', (threshold, complementOutcomes, eventOutcomes, complementFraction) => {
    const result = fairDieComplementProbability(Number(threshold));
    expect(result.complementOutcomes).toEqual(complementOutcomes);
    expect(result.eventOutcomes).toEqual(eventOutcomes);
    expect(result.eventFavorableCount + result.complementFavorableCount).toBe(result.totalCount);
    expect(result.eventOutcomes.some((outcome) => result.complementOutcomes.includes(outcome))).toBe(false);
    expect([...result.complementOutcomes, ...result.eventOutcomes].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(result.complementReducedFraction).toBe(complementFraction);
    expect(result.eventProbability + result.complementProbability).toBeCloseTo(1, 12);
  });

  it.each([0, 7, 1.5, Number.NaN, Number.POSITIVE_INFINITY])('拒绝非法阈值 %s', (threshold) => {
    expect(() => fairDieAtLeastProbability(threshold)).toThrow(RangeError);
    expect(() => fairDieComplementProbability(threshold)).toThrow(RangeError);
  });
});
