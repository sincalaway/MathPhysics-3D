import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { juniorFreeFallTopic } from './free-fall.topic';

describe('初中自由落体主题记录', () => {
  it('通过 Schema、保持草稿并登记正确的边界', () => {
    expect(() => TopicSchema.parse(juniorFreeFallTopic)).not.toThrow();
    expect(juniorFreeFallTopic.reviewStatus).toBe('draft');
    expect(juniorFreeFallTopic.lastReviewed).toBeNull();
    expect(juniorFreeFallTopic.animationType).toBe('free-fall-2d');
    expect(juniorFreeFallTopic.formulaLatex).toContain('gt^2');
    expect(juniorFreeFallTopic.conditions.join(' ')).toContain('空气阻力可忽略');
    expect(juniorFreeFallTopic.conditions.join(' ')).toContain('竖直向下为正方向');
    expect(juniorFreeFallTopic.conditions.join(' ')).toContain('不是实验计时');
    expect(juniorFreeFallTopic.exercises).toHaveLength(3);
    expect(juniorFreeFallTopic.sources.some((source) => source.url === 'https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects')).toBe(true);
  });
});
