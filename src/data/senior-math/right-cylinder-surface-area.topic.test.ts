import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorRightCylinderSurfaceAreaTopic } from './right-cylinder-surface-area.topic';

describe('直圆柱侧面积与表面积专题数据', () => {
  it('结构、公式、边界、案例来源和审核状态正确', () => {
    const topic = TopicSchema.parse(seniorRightCylinderSurfaceAreaTopic);
    expect(topic.id).toBe('senior-right-cylinder-surface-area');
    expect(topic.animationType).toBe('right-cylinder-surface-area-3d');
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
    expect(topic.formulaLatex).toContain('S_{侧}=2\\pi rh');
    expect(topic.formulaLatex).toContain('S_{全}=2\\pi rh+2\\pi r^2');
    expect(topic.conditions.join(' ')).toContain('不扩展斜柱、圆锥');
    expect(topic.conditions.join(' ')).toContain('不讨论材料厚度');
    expect(topic.conditions.join(' ')).toContain('不是 r>0、h>0 的定义域限制');
    expect(topic.examples[0].answer).toContain('32π cm²');
    expect(topic.exercises.map(({ answer }) => answer)).toEqual(['8π cm²', '32π cm²']);
    expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
      'https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area',
      'https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area',
    ]));
  });
});
