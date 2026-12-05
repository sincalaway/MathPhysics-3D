import { describe, expect, it } from 'vitest';
import { negativeBinomialSecondHeadDistribution, negativeBinomialSecondHeadTailAfter } from './negativeBinomialSecondHead';

describe('固定公平硬币第二次正面等待时间负二项分布', () => {
  it('随机变量是第二次正面所在的抛掷编号，支持集从2开始', () => {
    const model = negativeBinomialSecondHeadDistribution();
    expect(model.outcomes.map(({ trials }) => trials)).toEqual([2, 3, 4, 5, 6, 7]);
  });

  it('第n次出现第二个正面有n−1条等可能路径，点概率为(n−1)/2^n', () => {
    const model = negativeBinomialSecondHeadDistribution();
    expect(model.outcomes.map(({ possiblePaths, probabilityLabel }) => [possiblePaths, probabilityLabel])).toEqual([
      [1, '1/4'], [2, '1/4'], [3, '3/16'], [4, '1/8'], [5, '5/64'], [6, '3/64'],
    ]);
    for (const outcome of model.outcomes) {
      expect(outcome.samplePaths).toHaveLength(outcome.trials - 1);
      expect(outcome.samplePaths.every((path) => path.length === outcome.trials && path.endsWith('H') && [...path].filter((face) => face === 'H').length === 2)).toBe(true);
      expect(outcome.probability).toBe(outcome.possiblePaths * outcome.singlePathProbability);
    }
    expect(model.outcomes[2].samplePaths).toEqual(['HTTH', 'THTH', 'TTHH']);
  });

  it('累计概率和尾概率由前m次出现零或一个正面得到', () => {
    const model = negativeBinomialSecondHeadDistribution();
    expect(model.outcomes.map(({ cumulativeProbabilityLabel }) => cumulativeProbabilityLabel)).toEqual([
      '1/4', '1/2', '11/16', '13/16', '57/64', '15/16',
    ]);
    expect(model.outcomes.map(({ tailProbabilityLabel }) => tailProbabilityLabel)).toEqual([
      '3/4', '1/2', '5/16', '3/16', '7/64', '1/16',
    ]);
    for (const outcome of model.outcomes) {
      expect(outcome.cumulativeProbability + outcome.tailProbability).toBe(1);
      expect(outcome.tailProbability).toBe(negativeBinomialSecondHeadTailAfter(outcome.trials));
    }
    expect(negativeBinomialSecondHeadTailAfter(0)).toBe(1);
    expect(negativeBinomialSecondHeadTailAfter(1)).toBe(1);
    expect(() => negativeBinomialSecondHeadTailAfter(-1)).toThrow(RangeError);
    expect(() => negativeBinomialSecondHeadTailAfter(1.5)).toThrow(RangeError);
  });

  it('有限显示n=2至7的概率质量为15/16，并显式补回N>7的1/16', () => {
    const model = negativeBinomialSecondHeadDistribution();
    const displayedMass = model.outcomes.reduce((sum, outcome) => sum + outcome.probability, 0);
    expect(displayedMass).toBe(15 / 16);
    expect(model.displayedProbability).toBe(15 / 16);
    expect(model.displayedProbabilityLabel).toBe('1/4 + 1/4 + 3/16 + 1/8 + 5/64 + 3/64 = 15/16');
    expect(model.remainingTail).toEqual({
      afterTrials: 7,
      probability: 1 / 16,
      probabilityLabel: '1/16',
      eventLabel: '前 7 次中正面不超过 1 次；第二次正面在第 8 次或更晚',
    });
    expect(displayedMass + model.remainingTail.probability).toBe(1);
    expect(model.totalProbabilityLabel).toBe('15/16 + 1/16 = 1');
  });
});
