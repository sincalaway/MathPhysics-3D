import { describe, expect, it } from 'vitest';
import { estimateSampleMeanStandardError, seniorSampleMeanStandardErrorModel } from './seniorSampleMeanStandardError';

describe('固定整数样本的样本均值标准误估计模型', () => {
  it('从固定样本 [2,4,6] 复用 n、均值与样本标准差并计算估计值', () => {
    const model = seniorSampleMeanStandardErrorModel();
    expect(model.values).toEqual([2, 4, 6]);
    expect(model.sampleSize).toBe(3);
    expect(model.sampleMean).toBe(4);
    expect(model.sampleStandardDeviation).toBe(2);
    expect(model.estimatedStandardError).toBeCloseTo(2 / Math.sqrt(3), 12);
    expect(model.estimatedStandardErrorLabel).toBe('2/√3 ≈ 1.1547');
  });

  it('按 s/√n 计算不同样本量的公式对照值', () => {
    expect(estimateSampleMeanStandardError(2, 2)).toBeCloseTo(Math.sqrt(2), 12);
    expect(estimateSampleMeanStandardError(2, 4)).toBe(1);
    expect(estimateSampleMeanStandardError(2, 12)).toBeCloseTo(1 / Math.sqrt(3), 12);
    expect(estimateSampleMeanStandardError(0, 3)).toBe(0);
  });

  it('拒绝无效样本标准差与不合规样本量', () => {
    for (const standardDeviation of [-1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => estimateSampleMeanStandardError(standardDeviation, 3)).toThrow(RangeError);
    }
    for (const sampleSize of [0, 1, 2.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => estimateSampleMeanStandardError(2, sampleSize)).toThrow(RangeError);
    }
  });

  it('沿用固定整数样本输入边界并拒绝不足记录或非整数值', () => {
    expect(() => seniorSampleMeanStandardErrorModel([3])).toThrow(RangeError);
    expect(() => seniorSampleMeanStandardErrorModel([1, 2.5])).toThrow(TypeError);
  });
});
