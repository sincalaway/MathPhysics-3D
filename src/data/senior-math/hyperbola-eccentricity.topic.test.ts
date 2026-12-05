import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorHyperbolaEccentricityTopic } from './hyperbola-eccentricity.topic';

describe('双曲线离心率专题数据', () => {
  it('符合主题结构，范围与审核状态保持明确', () => {
    const parsed = TopicSchema.parse(seniorHyperbolaEccentricityTopic);
    expect(parsed.id).toBe('senior-hyperbola-eccentricity');
    expect(parsed.reviewStatus).toBe('draft');
    expect(parsed.lastReviewed).toBeNull();
    expect(parsed.relatedTopics).toContain('senior-hyperbola-standard-form');
    expect(parsed.conditions.join(' ')).toContain('不要求 a≥b 或 b≥a');
    expect(parsed.conditions.join(' ')).toContain('也不表示 b/a≤1');
    expect(parsed.formulaLatex).toContain('\\sqrt{1+');
  });
});
