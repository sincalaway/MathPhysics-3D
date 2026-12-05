import { TopicSchema } from '../../types/topic';
import { seniorSphereSurfaceAreaTopic } from './sphere-surface-area.topic';
import { describe, expect, it } from 'vitest';

describe('seniorSphereSurfaceAreaTopic', () => {
  it('schema、公式、边界、来源和草稿状态正确', () => {
    const topic = TopicSchema.parse(seniorSphereSurfaceAreaTopic);
    expect(topic.id).toBe('senior-sphere-surface-area');
    expect(topic.animationType).toBe('sphere-surface-area-3d');
    expect(topic.formulaLatex).toContain('4\\pi r^2');
    expect(topic.formulaLatex).toContain('\\pi d^2');
    expect(topic.conditions.join(' ')).toContain('不把表面积当作实心球体积');
    expect(topic.conditions.join(' ')).toContain('r>0');
    expect(topic.sources.map((source) => source.url)).toContain('https://flexbooks.ck12.org/cbook/ck-12-middle-school-math-concepts-grade-8/section/8.14/primary/lesson/surface-area-of-spheres-msm8/');
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
  });
});
