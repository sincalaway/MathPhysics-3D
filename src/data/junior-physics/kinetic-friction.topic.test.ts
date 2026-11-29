import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { juniorKineticFrictionTopic } from './kinetic-friction.topic';

describe('junior kinetic-friction topic', () => {
  it('符合主题 Schema 且保留待学科审核的草稿状态', () => {
    expect(() => TopicSchema.parse(juniorKineticFrictionTopic)).not.toThrow();
    expect(juniorKineticFrictionTopic.reviewStatus).toBe('draft');
    expect(juniorKineticFrictionTopic.lastReviewed).toBeNull();
    expect(juniorKineticFrictionTopic.animationType).toBe('kinetic-friction-2d');
  });

  it('明确限制为已发生相对滑动并标注经验近似及竖直平衡条件', () => {
    expect(juniorKineticFrictionTopic.formulaLatex).toContain('\\approx');
    expect(juniorKineticFrictionTopic.conditions.join(' ')).toMatch(/已经发生相对滑动/);
    expect(juniorKineticFrictionTopic.conditions.join(' ')).toMatch(/不被定义为必须小于 1/);
    expect(juniorKineticFrictionTopic.conditions.join(' ')).toMatch(/额外竖直力或竖直加速度/);
    expect(juniorKineticFrictionTopic.sources).toHaveLength(3);
  });

  it('教学示例和三道练习的数值与公式相符', () => {
    expect(juniorKineticFrictionTopic.examples[0]?.answer).toContain('5.88 N');
    expect(juniorKineticFrictionTopic.exercises.map((exercise) => exercise.answer)).toEqual(['5.88', '9.8', '5.88']);
  });
});
