import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorRightConeSurfaceAreaTopic } from './right-cone-surface-area.topic';

describe('直圆锥侧面积与表面积专题数据', () => {
  it('结构、公式、边界、3-4-5 案例、来源和审核状态正确', () => {
    const topic = TopicSchema.parse(seniorRightConeSurfaceAreaTopic);
    expect(topic.id).toBe('senior-right-cone-surface-area');
    expect(topic.animationType).toBe('right-cone-surface-area-3d');
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
    expect(topic.formulaLatex).toContain('l=\\sqrt{r^2+h^2}');
    expect(topic.formulaLatex).toContain('S_{侧}=\\pi rl');
    expect(topic.formulaLatex).toContain('S_{全}=\\pi rl+\\pi r^2');
    expect(topic.conditions.join(' ')).toContain('排除斜锥、圆台、厚度');
    expect(topic.conditions.join(' ')).toContain('不可把 h 与 l 混淆');
    expect(topic.conditions.join(' ')).toContain('不把透明度当作面积');
    expect(topic.examples[0].answer).toContain('15π cm²');
    expect(topic.examples[0].answer).toContain('9π cm²');
    expect(topic.examples[0].answer).toContain('24π cm²');
    expect(topic.examples[0].answer).toContain('216°');
    expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
      'https://openstax.org/books/calculus-volume-1/pages/6-4-arc-length-of-a-curve-and-surface-area',
      'https://www.mathwords.com/r/right_circular_cone.htm',
    ]));
  });
});
