import { describe, expect, it } from 'vitest';
import { geometricFirstHeadDistribution } from './geometricFirstHead';

describe('公平硬币首次正面等待时间几何分布', () => {
  it('使用首次正面所在抛掷编号，支持集从1开始且路径为T…TH', () => {
    const model = geometricFirstHeadDistribution();
    expect(model.outcomes.map(({ trials, eventPath }) => [trials, eventPath])).toEqual([
      [1, 'H'], [2, 'TH'], [3, 'TTH'], [4, 'TTTH'], [5, 'TTTTH'], [6, 'TTTTTH'],
    ]);
  });

  it('前六项的精确概率依次减半，前三个关键值分别为1/2、1/4、1/8', () => {
    const model = geometricFirstHeadDistribution();
    expect(model.outcomes.map(({ probabilityLabel }) => probabilityLabel)).toEqual(['1/2', '1/4', '1/8', '1/16', '1/32', '1/64']);
    for (const [index, outcome] of model.outcomes.entries()) {
      expect(outcome.probability).toBe(1 / (2 ** (index + 1)));
      if (index > 0) expect(outcome.probability / model.outcomes[index - 1].probability).toBe(0.5);
    }
  });

  it('每个k的累计概率为1−2^-k，尾概率为2^-k且二者之和为1', () => {
    const model = geometricFirstHeadDistribution();
    for (const outcome of model.outcomes) {
      const expectedTail = 1 / (2 ** outcome.trials);
      expect(outcome.tailProbability).toBe(expectedTail);
      expect(outcome.cumulativeProbability).toBe(1 - expectedTail);
      expect(outcome.cumulativeProbability + outcome.tailProbability).toBe(1);
    }
    expect(model.outcomes[2]).toMatchObject({ cumulativeProbabilityLabel: '7/8', tailProbabilityLabel: '1/8' });
  });

  it('六项只覆盖63/64，显式补入T>6的1/64使总概率恰为1', () => {
    const model = geometricFirstHeadDistribution();
    const displayedMass = model.outcomes.reduce((sum, outcome) => sum + outcome.probability, 0);
    expect(displayedMass).toBe(63 / 64);
    expect(model.displayedProbabilityLabel).toBe('1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64 = 63/64');
    expect(model.remainingTail).toEqual({ afterTrials: 6, probability: 1 / 64, probabilityLabel: '1/64', eventLabel: '前 6 次均为反面；此后继续试验' });
    expect(displayedMass + model.remainingTail.probability).toBe(1);
    expect(model.totalProbabilityLabel).toBe('63/64 + 1/64 = 1');
  });
});
