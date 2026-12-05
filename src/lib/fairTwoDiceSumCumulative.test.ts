import { describe, expect, it } from 'vitest';
import { fairTwoSixSidedDiceSumCumulativeAt, fairTwoSixSidedDiceSumCumulativeDistribution } from './fairTwoDiceSumCumulative';

describe('两枚公平六面骰点数和的离散累积分布', () => {
  it('从36个有序结果按点数和逐项累加，而不是硬编码样本', () => {
    const model = fairTwoSixSidedDiceSumCumulativeDistribution();
    expect(model.orderedPairs).toHaveLength(36);
    expect(model.outcomes.map(({ sum }) => sum)).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(model.outcomes.map(({ cumulativeOrderedOutcomeCount }) => cumulativeOrderedOutcomeCount)).toEqual([1, 3, 6, 10, 15, 21, 26, 30, 33, 35, 36]);
    expect(model.outcomes.map(({ probabilityLabel }) => probabilityLabel)).toEqual(['1/36', '1/12', '1/6', '5/18', '5/12', '7/12', '13/18', '5/6', '11/12', '35/36', '1']);
    expect(model.totalCumulativeOutcomeCount).toBe(36);
    expect(model.totalProbabilityLabel).toBe('36/36 = 1');
  });

  it('包含零概率起点、整数支撑点和概率为1的终点', () => {
    const model = fairTwoSixSidedDiceSumCumulativeDistribution();
    expect(model.thresholds.map(({ threshold }) => threshold)).toEqual(Array.from({ length: 13 }, (_, index) => index + 1));
    expect(model.thresholds.map(({ cumulativeOrderedOutcomeCount }) => cumulativeOrderedOutcomeCount)).toEqual([0, 1, 3, 6, 10, 15, 21, 26, 30, 33, 35, 36, 36]);
    expect(model.thresholds[0]).toMatchObject({ probabilityLabel: '0', probability: 0 });
    expect(model.thresholds.at(-1)).toMatchObject({ probabilityLabel: '1', probability: 1 });
  });

  it('累积计数和概率单调不减，并在七点处等于21/36', () => {
    const values = fairTwoSixSidedDiceSumCumulativeDistribution().outcomes;
    for (let index = 1; index < values.length; index += 1) {
      expect(values[index].cumulativeOrderedOutcomeCount).toBeGreaterThanOrEqual(values[index - 1].cumulativeOrderedOutcomeCount);
      expect(values[index].probability).toBeGreaterThanOrEqual(values[index - 1].probability);
    }
    expect(values.find(({ sum }) => sum === 7)).toMatchObject({ cumulativeOrderedOutcomeCount: 21, rawProbabilityLabel: '21/36', probabilityLabel: '7/12' });
  });

  it('按小于等于阈值计数，非整数阈值落在相邻整数台阶的平台上', () => {
    expect(fairTwoSixSidedDiceSumCumulativeAt(1)).toMatchObject({ cumulativeOrderedOutcomeCount: 0, probabilityLabel: '0' });
    expect(fairTwoSixSidedDiceSumCumulativeAt(2)).toMatchObject({ cumulativeOrderedOutcomeCount: 1, probabilityLabel: '1/36' });
    expect(fairTwoSixSidedDiceSumCumulativeAt(6.5)).toMatchObject({ cumulativeOrderedOutcomeCount: 15, rawProbabilityLabel: '15/36', probabilityLabel: '5/12' });
    expect(fairTwoSixSidedDiceSumCumulativeAt(7)).toMatchObject({ cumulativeOrderedOutcomeCount: 21, probabilityLabel: '7/12' });
    expect(fairTwoSixSidedDiceSumCumulativeAt(7.5)).toMatchObject({ cumulativeOrderedOutcomeCount: 21, probabilityLabel: '7/12' });
    expect(fairTwoSixSidedDiceSumCumulativeAt(12)).toMatchObject({ cumulativeOrderedOutcomeCount: 36, probabilityLabel: '1' });
    expect(fairTwoSixSidedDiceSumCumulativeAt(-Infinity).cumulativeOrderedOutcomeCount).toBe(0);
    expect(fairTwoSixSidedDiceSumCumulativeAt(Infinity).probability).toBe(1);
    expect(() => fairTwoSixSidedDiceSumCumulativeAt(Number.NaN)).toThrow(RangeError);
  });
});
