import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorParabolaTangentsFromPointTopic } from './parabola-tangents-from-point.topic';
describe('给定点作标准抛物线切线专题数据', () => {
  it('结构、公式、来源和审核状态正确', () => {
    const topic = TopicSchema.parse(seniorParabolaTangentsFromPointTopic);
    expect(topic.id).toBe('senior-parabola-tangents-from-point');
    expect(topic.animationType).toBe('parabola-tangents-from-point-2d');
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
    expect(topic.formulaLatex).toContain('pt^2-kt+h=0');
    expect(topic.conditions.join(' ')).toContain('不能称为水平');
    expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
      'https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola',
      'https://www.simply.science/popups/Parabola_new_theorems_proofs.html',
      'https://mathworld.wolfram.com/Parabola.html',
    ]));
  });
});
