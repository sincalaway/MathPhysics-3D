import { describe, expect, it } from 'vitest';
import { probabilityFromRelativeFrequencyTopic } from './probability-from-relative-frequency.topic';

describe('probability-from-relative-frequency topic', () => {
  it('records the requested scope, estimate formula, controlled inputs, and finite-sample caveat', () => {
    expect(probabilityFromRelativeFrequencyTopic).toMatchObject({
      id: 'probability-from-relative-frequency',
      title: '重复试验的相对频率与概率估计',
      subject: 'math',
      stage: 'junior',
      animationType: 'probability-from-relative-frequency-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(probabilityFromRelativeFrequencyTopic.formulaLatex).toContain('m}{n}');
    expect(probabilityFromRelativeFrequencyTopic.parameters.map(({ key, min, max, initial }) => ({ key, min, max, initial }))).toEqual([
      { key: 'm', min: 0, max: 20, initial: 13 },
      { key: 'n', min: 1, max: 20, initial: 20 },
    ]);
    expect(probabilityFromRelativeFrequencyTopic.conditions.join(' ')).toContain('0≤m≤n');
    expect(probabilityFromRelativeFrequencyTopic.conditions.join(' ')).toContain('不表示真实概率已知');
    expect(probabilityFromRelativeFrequencyTopic.conditions.join(' ')).toContain('不生成随机记录');
    expect(probabilityFromRelativeFrequencyTopic.conditions.join(' ')).toContain('不扩展到等可能样本空间的理论概率');
    expect(probabilityFromRelativeFrequencyTopic.sources.some(({ url }) => url === 'https://openstax.org/books/principles-data-science/pages/3-4-probability-theory')).toBe(true);
  });
});
