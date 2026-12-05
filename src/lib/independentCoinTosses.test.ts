import { describe, expect, it } from 'vitest';
import { independentFairCoinTossModel } from './independentCoinTosses';

describe('两次独立公平硬币投掷模型', () => {
  it('列出四个不同的有序结果并按首尾投掷定义 A、B', () => {
    const result = independentFairCoinTossModel();
    expect(result.sampleSpace.map(({ id }) => id)).toEqual(['HH', 'HT', 'TH', 'TT']);
    expect(new Set(result.sampleSpace.map(({ id }) => id)).size).toBe(4);
    expect(result.eventA).toEqual(['HH', 'HT']);
    expect(result.eventB).toEqual(['HH', 'TH']);
    expect(result.intersection).toEqual(['HH']);
    expect(result.sampleSpace.map(({ id, inA, inB, inIntersection }) => [id, inA, inB, inIntersection])).toEqual([
      ['HH', true, true, true],
      ['HT', true, false, false],
      ['TH', false, true, false],
      ['TT', false, false, false],
    ]);
  });

  it('在公平且独立的模型假设下验证乘法判据和条件概率', () => {
    const result = independentFairCoinTossModel();
    expect(result).toMatchObject({
      totalOutcomeCount: 4,
      eventACount: 2,
      eventBCount: 2,
      intersectionCount: 1,
      probabilityA: '2/4 = 1/2',
      probabilityB: '2/4 = 1/2',
      probabilityIntersection: '1/4',
      probabilityProduct: '1/2 × 1/2 = 1/4',
      conditionalProbabilityBGivenA: '1/2',
      independent: true,
    });
    expect(result.intersectionCount / result.totalOutcomeCount).toBe((result.eventACount / result.totalOutcomeCount) * (result.eventBCount / result.totalOutcomeCount));
  });
});
