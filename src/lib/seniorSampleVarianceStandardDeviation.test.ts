import { describe, expect, it } from 'vitest';
import { seniorSampleVarianceStandardDeviationModel } from './seniorSampleVarianceStandardDeviation';

describe('固定整数样本方差与标准差模型', () => {
  it('使用样本均值、平方离差和以及 n−1 分母', () => {
    const model = seniorSampleVarianceStandardDeviationModel();
    expect(model.values).toEqual([2, 4, 6]);
    expect(model.sampleSize).toBe(3);
    expect(model.sampleMean).toBe(4);
    expect(model.rows.map(({ deviation, squaredDeviation }) => [deviation, squaredDeviation])).toEqual([
      [-2, 4],
      [0, 0],
      [2, 4],
    ]);
    expect(model.squaredDeviationSum).toBe(8);
    expect(model.degreesOfFreedom).toBe(2);
    expect(model.sampleVariance).toBe(4);
    expect(model.sampleStandardDeviation).toBe(2);
    expect(model.sampleVarianceLabel).toBe('8/2 = 4');
    expect(model.sampleStandardDeviationLabel).toBe('√4 = 2');
  });

  it('可处理两条样本记录与零离散度', () => {
    const twoValues = seniorSampleVarianceStandardDeviationModel([0, 4]);
    expect(twoValues.sampleMean).toBe(2);
    expect(twoValues.degreesOfFreedom).toBe(1);
    expect(twoValues.squaredDeviationSum).toBe(8);
    expect(twoValues.sampleVariance).toBe(8);
    expect(twoValues.sampleStandardDeviation).toBeCloseTo(Math.sqrt(8), 12);

    const equalValues = seniorSampleVarianceStandardDeviationModel([5, 5, 5]);
    expect(equalValues.sampleVariance).toBe(0);
    expect(equalValues.sampleStandardDeviation).toBe(0);
  });

  it('拒绝少于两条记录以及非整数样本', () => {
    expect(() => seniorSampleVarianceStandardDeviationModel([3])).toThrow(RangeError);
    expect(() => seniorSampleVarianceStandardDeviationModel([1, 2.5])).toThrow(TypeError);
  });
});
