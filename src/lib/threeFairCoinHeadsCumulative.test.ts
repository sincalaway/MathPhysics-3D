import { describe, expect, it } from 'vitest';
import { threeFairCoinHeadsCumulativeAt, threeFairCoinHeadsCumulativeModel } from './threeFairCoinHeadsCumulative';

describe('固定三次独立公平抛硬币正面次数的累积分布函数', () => {
  it('从既有八个有序序列和二项 PMF 得到四个整数阈值累计值', () => {
    const model = threeFairCoinHeadsCumulativeModel();
    expect(model.sampleSpace).toHaveLength(8);
    expect(model.outcomes.map(({ favorableCount, probabilityLabel, cumulativeOutcomeCount, cumulativeProbabilityLabel }) => ({ favorableCount, probabilityLabel, cumulativeOutcomeCount, cumulativeProbabilityLabel }))).toEqual([
      { favorableCount: 1, probabilityLabel: '1/8', cumulativeOutcomeCount: 1, cumulativeProbabilityLabel: '1/8' },
      { favorableCount: 3, probabilityLabel: '3/8', cumulativeOutcomeCount: 4, cumulativeProbabilityLabel: '1/2' },
      { favorableCount: 3, probabilityLabel: '3/8', cumulativeOutcomeCount: 7, cumulativeProbabilityLabel: '7/8' },
      { favorableCount: 1, probabilityLabel: '1/8', cumulativeOutcomeCount: 8, cumulativeProbabilityLabel: '1' },
    ]);
    expect(model.totalProbabilityLabel).toBe('1/8 + 3/8 + 3/8 + 1/8 = 1');
  });

  it('完整给出五个右连续区间并在跳跃点包含等号', () => {
    const model = threeFairCoinHeadsCumulativeModel();
    expect(model.segments.map(({ intervalLabel, cumulativeOutcomeCount, probabilityLabel }) => [intervalLabel, cumulativeOutcomeCount, probabilityLabel])).toEqual([
      ['x<0', 0, '0'], ['0≤x<1', 1, '1/8'], ['1≤x<2', 4, '1/2'], ['2≤x<3', 7, '7/8'], ['x≥3', 8, '1'],
    ]);
    expect([0, 1, 2, 3].map((x) => threeFairCoinHeadsCumulativeAt(x).probabilityLabel)).toEqual(['1/8', '1/2', '7/8', '1']);
    expect(threeFairCoinHeadsCumulativeAt(0).intervalLabel).toBe('0≤x<1');
    expect(threeFairCoinHeadsCumulativeAt(1).intervalLabel).toBe('1≤x<2');
    expect(threeFairCoinHeadsCumulativeAt(2).intervalLabel).toBe('2≤x<3');
    expect(threeFairCoinHeadsCumulativeAt(3).intervalLabel).toBe('x≥3');
  });

  it('非整数阈值位于正确平台，边界两侧不会混淆严格与非严格不等号', () => {
    expect(threeFairCoinHeadsCumulativeAt(-0.01)).toMatchObject({ probabilityLabel: '0', cumulativeOutcomeCount: 0 });
    expect(threeFairCoinHeadsCumulativeAt(0.5)).toMatchObject({ probabilityLabel: '1/8', cumulativeOutcomeCount: 1 });
    expect(threeFairCoinHeadsCumulativeAt(1.5)).toMatchObject({ probabilityLabel: '1/2', cumulativeOutcomeCount: 4 });
    expect(threeFairCoinHeadsCumulativeAt(2.5)).toMatchObject({ probabilityLabel: '7/8', cumulativeOutcomeCount: 7 });
    expect(threeFairCoinHeadsCumulativeAt(3.01)).toMatchObject({ probabilityLabel: '1', cumulativeOutcomeCount: 8 });
  });

  it('支持无穷端点并拒绝非实数 NaN 阈值', () => {
    expect(threeFairCoinHeadsCumulativeAt(Number.NEGATIVE_INFINITY).probabilityLabel).toBe('0');
    expect(threeFairCoinHeadsCumulativeAt(Number.POSITIVE_INFINITY).probabilityLabel).toBe('1');
    expect(() => threeFairCoinHeadsCumulativeAt(Number.NaN)).toThrow(RangeError);
  });
});
