import { describe, expect, it } from 'vitest';
import { topics } from '../topics';
import { juniorPhysicsTopics } from './topics';

describe('阶段五初中物理首批内容', () => {
  it('只录入三个边界清楚的代表主题，且全部仍是草稿', () => {
    expect(juniorPhysicsTopics.map((topic) => topic.id)).toEqual([
      'junior-density',
      'junior-plane-mirror-reflection',
      'junior-ohms-law',
    ]);
    for (const topic of juniorPhysicsTopics) {
      expect(topic.subject).toBe('physics');
      expect(topic.stage).toBe('junior');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.sources.length).toBeGreaterThanOrEqual(2);
      for (const parameter of topic.parameters) {
        expect(parameter.initial).toBeGreaterThanOrEqual(parameter.min);
        expect(parameter.initial).toBeLessThanOrEqual(parameter.max);
      }
    }
  });

  it('关键条件与动画类别分别明确了密度排水、法线角和欧姆导体模型', () => {
    const density = juniorPhysicsTopics[0];
    const reflection = juniorPhysicsTopics[1];
    const ohms = juniorPhysicsTopics[2];
    expect(density.animationType).toBe('density-measure-2d');
    expect(density.conditions.join(' ')).toContain('V=V₁−V₀');
    expect(density.conditions.join(' ')).toContain('1 g/cm³ = 1000 kg/m³');
    expect(reflection.animationType).toBe('reflection-2d');
    expect(reflection.conditions.join(' ')).toContain('法线');
    expect(ohms.animationType).toBe('ohms-law-2d');
    expect(ohms.conditions.join(' ')).toContain('欧姆导体');
    expect(ohms.conditions.join(' ')).toContain('常规电流');
  });

  it('三个主题都可从全局知识库按 ID 查到', () => {
    const globalIds = new Set(topics.map((topic) => topic.id));
    for (const topic of juniorPhysicsTopics) expect(globalIds.has(topic.id)).toBe(true);
  });
});
