import { describe, expect, it } from 'vitest';
import { dampedHarmonicMotionState } from './dampedHarmonicMotion';

describe('阻尼简谐运动解析模型', () => {
  it('按 c 与临界值区分无阻尼、欠阻尼、临界和过阻尼', () => {
    expect(dampedHarmonicMotionState(0.05, 1, 40, 0, 0.2).regime).toBe('undamped');
    expect(dampedHarmonicMotionState(0.05, 1, 40, 4, 0.2).regime).toBe('underdamped');
    expect(dampedHarmonicMotionState(0.05, 1, 40, 2 * Math.sqrt(40), 0.2).regime).toBe('critical');
    expect(dampedHarmonicMotionState(0.05, 1, 40, 20, 0.2).regime).toBe('overdamped');
  });
  it('四种解析解均满足 x(0)=A、v(0)=0，并给出临界系数', () => {
    for (const c of [0, 4, 2 * Math.sqrt(40), 20]) {
      const state = dampedHarmonicMotionState(0.05, 1, 40, c, 0);
      expect(state.positionM).toBeCloseTo(0.05, 12);
      expect(state.velocityMPerS).toBeCloseTo(0, 12);
    }
    expect(dampedHarmonicMotionState(0.05, 1, 40, 0, 0).criticalDampingCoefficientNsPerM).toBeCloseTo(12.6491106407, 10);
  });
  it('欠阻尼包络衰减而无阻尼保持周期幅值，过/临界阻尼趋近平衡', () => {
    const undamped = dampedHarmonicMotionState(0.05, 1, 40, 0, 0.4);
    const under = dampedHarmonicMotionState(0.05, 1, 40, 4, 0.4);
    const critical = dampedHarmonicMotionState(0.05, 1, 40, 2 * Math.sqrt(40), 1);
    const over = dampedHarmonicMotionState(0.05, 1, 40, 20, 1);
    expect(Math.abs(undamped.positionM)).toBeLessThanOrEqual(0.05);
    expect(Math.abs(under.positionM)).toBeLessThan(0.05);
    expect(Math.abs(critical.positionM)).toBeLessThan(0.05);
    expect(Math.abs(over.positionM)).toBeLessThan(0.05);
  });
  it('零振幅保持平衡静止但仍保留阻尼分类和特征频率', () => {
    const state = dampedHarmonicMotionState(0, 1, 40, 4, 0.8);
    expect(state.regime).toBe('underdamped');
    expect(state.positionM).toBe(0);
    expect(state.velocityMPerS).toBe(0);
    expect(state.naturalAngularFrequencyRadPerS).toBeCloseTo(Math.sqrt(40));
  });
  it('拒绝不合法的质量、劲度系数、阻尼系数和进度', () => {
    expect(() => dampedHarmonicMotionState(0.1, 0, 40, 1, 0)).toThrow(RangeError);
    expect(() => dampedHarmonicMotionState(0.1, 1, -1, 1, 0)).toThrow(RangeError);
    expect(() => dampedHarmonicMotionState(0.1, 1, 40, -1, 0)).toThrow(RangeError);
    expect(() => dampedHarmonicMotionState(0.1, 1, 40, 1, 1.1)).toThrow(RangeError);
  });
});
