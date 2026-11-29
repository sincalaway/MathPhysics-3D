import { describe, expect, it } from 'vitest';
import { juniorNewtonsSecondLawTopic } from './newtons-second-law.topic';

describe('初中牛顿第二定律主题', () => {
  it('说明一维净力、质量与同向加速度关系并保持草稿状态', () => {
    expect(juniorNewtonsSecondLawTopic.id).toBe('junior-newtons-second-law');
    expect(juniorNewtonsSecondLawTopic.animationType).toBe('junior-newtons-second-law-2d');
    expect(juniorNewtonsSecondLawTopic.formulaLatex).toContain('\\sum \\vec F_{\\mathrm{ext}}=m\\vec a');
    expect(juniorNewtonsSecondLawTopic.formulaLatex).toContain('F_{\\mathrm{net}}=F_R-F_L');
    expect(juniorNewtonsSecondLawTopic.conditions.join(' ')).toContain('惯性参考系');
    expect(juniorNewtonsSecondLawTopic.conditions.join(' ')).toContain('质量 m 保持不变');
    expect(juniorNewtonsSecondLawTopic.conditions.join(' ')).toContain('F_net=F_R−F_L');
    expect(juniorNewtonsSecondLawTopic.conditions.join(' ')).toContain('不表示物体一定静止');
    expect(juniorNewtonsSecondLawTopic.conditions.join(' ')).toContain('不计算速度、位移、时间过程');
    expect(juniorNewtonsSecondLawTopic.examples[0]?.answer).toBe('5 m/s²，向右');
    expect(juniorNewtonsSecondLawTopic.exercises.map((exercise) => exercise.answer)).toEqual(['6', '1', '0']);
    expect(juniorNewtonsSecondLawTopic.relatedTopics).toEqual(['junior-newtons-first-law', 'junior-newtons-third-law']);
    expect(juniorNewtonsSecondLawTopic.reviewStatus).toBe('draft');
    expect(juniorNewtonsSecondLawTopic.lastReviewed).toBeNull();
  });

  it('列出适用于恒质量一维模型的参数范围与已打开来源', () => {
    expect(juniorNewtonsSecondLawTopic.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'massKg', min: 1, max: 10, initial: 2, unit: 'kg' }),
      expect.objectContaining({ key: 'forceRightN', min: 0, max: 50, initial: 20, unit: 'N' }),
      expect.objectContaining({ key: 'forceLeftN', min: 0, max: 50, initial: 10, unit: 'N' }),
    ]));
    expect(juniorNewtonsSecondLawTopic.sources.some((source) => source.url?.includes('/5-3-newtons-second-law'))).toBe(true);
    expect(juniorNewtonsSecondLawTopic.sources.some((source) => source.url?.includes('/4-3-newtons-second-law-of-motion-concept-of-a-system'))).toBe(true);
    expect(juniorNewtonsSecondLawTopic.sources.every((source) => typeof source.note === 'string')).toBe(true);
  });
});
