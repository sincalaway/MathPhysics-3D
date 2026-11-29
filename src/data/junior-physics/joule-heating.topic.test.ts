import { describe, expect, it } from 'vitest';
import { juniorPhysicsTopics } from './topics';

describe('焦耳定律与电流的热效应草稿主题', () => {
  const topic = juniorPhysicsTopics.find((item) => item.id === 'junior-joule-heating');

  it('保留待审核状态并将 Q 与电荷量区分', () => {
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('焦耳定律与电流的热效应');
    expect(topic?.animationType).toBe('joule-heating-2d');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(topic?.conditions.join(' ')).toContain('Q 指产生的热量/转化的能量，不是电荷量');
    expect(topic?.conditions.join(' ')).toContain('不预测电阻温度');
    expect(topic?.conditions.join(' ')).toContain('Q=∫I(t)²R(t) dt');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy');
    expect(topic?.sources.find((source) => source.url?.includes('20-4-electric-power-and-energy'))?.note).toContain('由这两个关系推得');
  });

  it('提供三个物理有效的默认参数和三道练习', () => {
    expect(topic?.parameters.map((parameter) => parameter.initial)).toEqual([0.5, 20, 1]);
    expect(topic?.exercises).toHaveLength(3);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual([
      'P=30 W；Q=3600 J',
      'P=2 W；Q=600 J',
      '4 倍；1200 J',
    ]);
    for (const parameter of topic?.parameters ?? []) {
      expect(parameter.initial).toBeGreaterThanOrEqual(parameter.min);
      expect(parameter.initial).toBeLessThanOrEqual(parameter.max);
    }
  });
});
