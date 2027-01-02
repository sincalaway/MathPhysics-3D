import { describe, expect, it } from 'vitest';
import { seniorSampleMeanStandardErrorModel } from '../../lib/seniorSampleMeanStandardError';
import { seniorMathTopics } from './topics';

describe('固定整数样本的样本均值标准误估计专题', () => {
  it('独立登记标准误公式、固定示例、模型前提和范围边界', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-standard-error-fixed-integer-sample');
    const model = seniorSampleMeanStandardErrorModel();
    expect(topic).toBeDefined();
    expect(topic).toMatchObject({
      stage: 'senior',
      subject: 'math',
      title: '固定整数样本的样本均值标准误估计',
      animationType: 'senior-sample-mean-standard-error-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('\\sqrt{n}');
    expect(topic?.formulaLatex).toContain('s');
    expect(topic?.conditions.join(' ')).toContain('独立同分布抽样模型');
    expect(topic?.conditions.join(' ')).toContain('固定数据本身不能证明');
    expect(topic?.conditions.join(' ')).toContain('不进行随机抽样或随机模拟');
    expect(topic?.conditions.join(' ')).toContain('中心极限定理、置信区间、假设检验');
    expect(topic?.parameters[0]).toMatchObject({ key: 'comparisonSampleSize', min: 2, max: 12, initial: 3 });
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages',
      'https://openstax.org/books/introductory-statistics-2e/pages/8-2-a-single-population-mean-using-the-student-t-distribution',
      'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
    ]);
    expect(model.sampleMean).toBe(4);
    expect(model.sampleStandardDeviation).toBe(2);
    expect(model.estimatedStandardError).toBeCloseTo(2 / Math.sqrt(3), 12);
    expect(topic?.examples[0].answer).toBe('2/√3 u≈1.1547 u');
    expect(topic?.exercises[0].answer).toBe('3/√3 u=√3 u≈1.7321 u');
  });
});
