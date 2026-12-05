import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorRightCylinderVolumeTopic } from './right-cylinder-volume.topic';

describe('直圆柱体积专题数据', () => {
  it('结构、边界、来源和审核状态正确', () => {
    const topic = TopicSchema.parse(seniorRightCylinderVolumeTopic);
    expect(topic.id).toBe('senior-right-cylinder-volume');
    expect(topic.animationType).toBe('right-cylinder-volume-3d');
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
    expect(topic.formulaLatex).toContain('V=Bh');
    expect(topic.conditions.join(' ')).toContain('排除斜柱');
    expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
      'https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area',
      'https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing',
    ]));
  });
});
