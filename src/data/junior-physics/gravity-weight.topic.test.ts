import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { juniorGravityWeightTopic } from './gravity-weight.topic';

describe('初中重力与质量主题', () => {
  it('保留地球/月球比较的公式、边界与草稿状态', () => {
    expect(TopicSchema.safeParse(juniorGravityWeightTopic).success).toBe(true);
    expect(juniorGravityWeightTopic.id).toBe('junior-gravity-weight');
    expect(juniorGravityWeightTopic.animationType).toBe('junior-gravity-weight-2d');
    expect(juniorGravityWeightTopic.formulaLatex).toContain('F_g=mg');
    expect(juniorGravityWeightTopic.conditions.join(' ')).toContain('质量 m');
    expect(juniorGravityWeightTopic.conditions.join(' ')).toContain('9.80 m/s²');
    expect(juniorGravityWeightTopic.conditions.join(' ')).toContain('1.62 m/s²');
    expect(juniorGravityWeightTopic.conditions.join(' ')).toContain('秤的表观读数');
    expect(juniorGravityWeightTopic.parameters).toEqual([
      expect.objectContaining({ key: 'massKg', min: 1, max: 10, initial: 5, unit: 'kg' }),
    ]);
    expect(juniorGravityWeightTopic.examples[0]?.answer).toBe('地球 19.6 N；月球 3.24 N');
    expect(juniorGravityWeightTopic.exercises.map((exercise) => exercise.answer)).toEqual(['6.48', '98,16.2', '5']);
    expect(juniorGravityWeightTopic.relatedTopics).toEqual(['junior-density', 'junior-newtons-second-law']);
    expect(juniorGravityWeightTopic.reviewStatus).toBe('draft');
    expect(juniorGravityWeightTopic.lastReviewed).toBeNull();
  });

  it('引用已经核读的质量/重量定义和官方表面重力数据来源', () => {
    expect(juniorGravityWeightTopic.sources.some((source) => source.url?.includes('/5-4-mass-and-weight'))).toBe(true);
    expect(juniorGravityWeightTopic.sources.some((source) => source.url?.includes('nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html'))).toBe(true);
    expect(juniorGravityWeightTopic.sources.every((source) => typeof source.note === 'string')).toBe(true);
  });
});
