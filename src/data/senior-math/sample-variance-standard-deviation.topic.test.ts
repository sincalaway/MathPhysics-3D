import { describe, expect, it } from 'vitest';
import { seniorSampleVarianceStandardDeviationModel } from '../../lib/seniorSampleVarianceStandardDeviation';
import { seniorMathTopics } from './topics';

describe('固定整数样本的样本方差与样本标准差专题', () => {
  it('登记 n−1 样本公式、固定示例、单位与范围边界', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-sample-variance-standard-deviation-fixed-integer-data');
    const model = seniorSampleVarianceStandardDeviationModel();
    expect(topic).toBeDefined();
    expect(topic).toMatchObject({
      stage: 'senior',
      subject: 'math',
      animationType: 'senior-sample-variance-standard-deviation-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('n-1');
    expect(topic?.conditions.join(' ')).toContain('默认样本为 [2,4,6]');
    expect(topic?.conditions.join(' ')).toContain('样本至少包含两条记录');
    expect(topic?.conditions.join(' ')).toContain('不进行随机抽样或随机模拟');
    expect(topic?.conditions.join(' ')).toContain('不讨论总体方差重讲');
    expect(topic?.variables.find((variable) => variable.symbol === 's²')?.unit).toBe('u²');
    expect(topic?.variables.find((variable) => variable.symbol === 's')?.unit).toBe('u');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data');
    expect(model.sampleMean).toBe(4);
    expect(model.sampleVariance).toBe(4);
    expect(model.sampleStandardDeviation).toBe(2);
    expect(topic?.exercises[0].answer).toBe('s²=1，s=1');
  });
});
