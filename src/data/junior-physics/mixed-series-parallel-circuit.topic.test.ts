import { describe, expect, it } from 'vitest';
import { juniorPhysicsTopics } from './topics';

describe('串联与并联组合的混联电路草稿主题', () => {
  const topic = juniorPhysicsTopics.find((item) => item.id === 'junior-mixed-series-parallel-circuit');

  it('显式限制为 R₁+(R₂∥R₃)，并保留课程审核状态为草稿', () => {
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('串联与并联组合的混联电路');
    expect(topic?.animationType).toBe('mixed-series-parallel-circuit-2d');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.conditions.join(' ')).toContain('R₂ 和 R₃ 必须共享同一对节点');
    expect(topic?.conditions.join(' ')).toContain('桥式网络');
    expect(topic?.conditions.join(' ')).toContain('电子漂移方向相反');
    expect(topic?.formulaLatex).toContain('R_2');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel');
  });

  it('提供三条可计算练习与四个范围内的默认参数', () => {
    expect(topic?.exercises).toHaveLength(3);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['20', '0.3', '0.1']);
    expect(topic?.parameters.map((parameter) => parameter.initial)).toEqual([12, 20, 30, 60]);
    for (const parameter of topic?.parameters ?? []) {
      expect(parameter.initial).toBeGreaterThanOrEqual(parameter.min);
      expect(parameter.initial).toBeLessThanOrEqual(parameter.max);
    }
  });
});
