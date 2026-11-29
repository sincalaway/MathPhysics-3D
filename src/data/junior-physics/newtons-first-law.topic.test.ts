import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { juniorNewtonsFirstLawTopic } from './newtons-first-law.topic';

describe('juniorNewtonsFirstLawTopic', () => {
  it('uses an inertial-frame zero-resultant condition and distinguishes rest from constant-velocity motion', () => {
    const topic = TopicSchema.parse(juniorNewtonsFirstLawTopic);
    expect(topic.id).toBe('junior-newtons-first-law');
    expect(topic.formulaLatex).toContain('\\sum');
    expect(topic.conditions.join(' ')).toContain('惯性参考系');
    expect(topic.conditions.join(' ')).toContain('速度矢量保持不变');
    expect(topic.conditions.join(' ')).toContain('惯性不是额外作用在物体上的力');
    expect(topic.conditions.join(' ')).toContain('不计算加速度或之后的速度');
  });

  it('has safe example ranges, three exercises, cited references, and remains a draft', () => {
    expect(juniorNewtonsFirstLawTopic.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'forceLeftN', min: 0, max: 50, initial: 20 }),
      expect.objectContaining({ key: 'forceRightN', min: 0, max: 50, initial: 20 }),
      expect.objectContaining({ key: 'initialVelocityMS', min: -5, max: 5, initial: 2 }),
    ]));
    expect(juniorNewtonsFirstLawTopic.exercises).toHaveLength(3);
    expect(juniorNewtonsFirstLawTopic.sources.some((source) => source.url?.includes('/5-2-newtons-first-law'))).toBe(true);
    expect(juniorNewtonsFirstLawTopic.sources.some((source) => source.url?.includes('nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion'))).toBe(true);
    expect(juniorNewtonsFirstLawTopic.sources.some((source) => source.url?.includes('oyc.yale.edu/physics/phys-200/lecture-3'))).toBe(true);
    expect(juniorNewtonsFirstLawTopic.reviewStatus).toBe('draft');
    expect(juniorNewtonsFirstLawTopic.lastReviewed).toBeNull();
  });
});
