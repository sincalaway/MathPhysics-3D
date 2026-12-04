import { describe, expect, it } from 'vitest';
import { topics } from '../topics';
import { seniorPhysicsTopics } from './topics';

describe('阶段六高中物理首批内容', () => {
  it('只录入六个代表主题，全部为草稿且保留来源和合法参数', () => {
    expect(seniorPhysicsTopics.map((topic) => topic.id)).toEqual([
      'senior-horizontal-projectile',
      'senior-newton-second-law',
      'senior-mechanical-energy-conservation',
      'senior-momentum-conservation-inelastic-collision',
      'senior-uniform-circular-motion',
      'senior-uniform-electric-field-particle-motion',
    ]);
    for (const topic of seniorPhysicsTopics) {
      expect(topic.subject).toBe('physics');
      expect(topic.stage).toBe('senior');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      expect(topic.sources.length).toBeGreaterThanOrEqual(3);
      for (const source of topic.sources) expect(source.url).toMatch(/^https:\/\//);
      for (const parameter of topic.parameters) {
        expect(parameter.initial).toBeGreaterThanOrEqual(parameter.min);
        expect(parameter.initial).toBeLessThanOrEqual(parameter.max);
      }
    }
  });

  it('主题条件显式包含平抛坐标方向、牛顿正负合力与机械能假设', () => {
    const projectile = seniorPhysicsTopics[0];
    const newton = seniorPhysicsTopics[1];
    const energy = seniorPhysicsTopics[2];
    const momentum = seniorPhysicsTopics[3];
    const circular = seniorPhysicsTopics[4];
    const electricField = seniorPhysicsTopics[5];
    expect(projectile.animationType).toBe('projectile-motion-2d');
    expect(projectile.conditions.join(' ')).toContain('竖直向上');
    expect(projectile.conditions.join(' ')).toContain('空气阻力');
    expect(newton.animationType).toBe('newtons-second-law-2d');
    expect(newton.conditions.join(' ')).toContain('Fₙₑₜ<0');
    expect(newton.conditions.join(' ')).toContain('惯性参考系');
    expect(energy.animationType).toBe('mechanical-energy-2d');
    expect(energy.conditions.join(' ')).toContain('忽略空气阻力、摩擦');
    expect(energy.conditions.join(' ')).toContain('Eₚ+Eₖ=mgh₀');
    expect(momentum.animationType).toBe('momentum-conservation-2d');
    expect(momentum.conditions.join(' ')).toContain('净外力冲量');
    expect(momentum.conditions.join(' ')).toContain('不守恒系统动能');
    expect(momentum.conditions.join(' ')).toContain('带符号');
    expect(circular.animationType).toBe('uniform-circular-motion-2d');
    expect(circular.conditions.join(' ')).toContain('不是除重力、弹力或摩擦力之外的一种新力');
    expect(circular.conditions.join(' ')).toContain('v=0');
    expect(electricField.animationType).toBe('uniform-electric-field-2d');
    expect(electricField.conditions.join(' ')).toContain('q=0 或 E=0');
    expect(electricField.conditions.join(' ')).toContain('边缘场');
    expect(electricField.conditions.join(' ')).toContain('碰板事件');
    expect(electricField.sources.some((source) => source.url?.includes('/18-4-electric-field-concept-of-a-field-revisited'))).toBe(true);
  });

  it('平抛主题覆盖零水平速度边界、分量练习和用户提供的课标材料', () => {
    const projectile = seniorPhysicsTopics[0];
    expect(projectile.parameters).toEqual([
      expect.objectContaining({ key: 'horizontalSpeed', min: 0, max: 20, initial: 10 }),
      expect.objectContaining({ key: 'initialHeight', min: 5, max: 30, initial: 19.6 }),
    ]);
    expect(projectile.conditions.join(' ')).toContain('v₀=0');
    expect(projectile.derivation.join(' ')).toContain('辅助线不是额外轨迹');
    expect(projectile.exercises).toHaveLength(3);
    expect(projectile.exercises.at(-1)).toMatchObject({ answer: '0' });
    expect(projectile.sources.some((source) => source.url?.includes('bksy.ecnu.edu.cn/_upload/article/files'))).toBe(true);
  });
  it('动量主题暴露零与反向共同速度边界而保持草稿状态', () => {
    const momentum = seniorPhysicsTopics[3];
    expect(momentum.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'velocity2Before', min: -10, max: 2, initial: 1 }),
    ]));
    expect(momentum.conditions.join(' ')).toContain('总动量为零或为负时共同速度为零或反向');
    expect(momentum.exercises).toHaveLength(2);
    expect(momentum.exercises.at(-1)).toMatchObject({ answer: '0' });
    expect(momentum.reviewStatus).toBe('draft');
    expect(momentum.lastReviewed).toBeNull();
  });

  it('新增高中物理条目可从应用全局知识库按 ID 查到', () => {
    const globalIds = new Set(topics.map((topic) => topic.id));
    for (const topic of seniorPhysicsTopics) expect(globalIds.has(topic.id)).toBe(true);
  });
});
