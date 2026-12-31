import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { TopicSchema } from '../../types/topic';
import { seniorSquarePyramidVolumeSlicingIntegralTopic as topic } from './senior-square-pyramid-volume-slicing-integral.topic';

describe('正四棱锥截面积积分专题数据', () => {
  it('结构、公式、参数范围、来源和草稿状态正确', () => {
    expect(TopicSchema.parse(topic)).toEqual(topic);
    expect(topic.id).toBe('senior-square-pyramid-volume-slicing-integral');
    expect(topic.animationType).toBe('senior-square-pyramid-slicing-integral-2d');
    expect(topic.parameters.map(({ key, min, max, initial, unit }) => [key, min, max, initial, unit])).toEqual([
      ['side', 1, 10, 6, 'cm'], ['height', 1, 10, 4, 'cm'],
    ]);
    expect(topic.formulaLatex).toContain('s=a');
    expect(topic.formulaLatex).toContain('A=a^2');
    expect(topic.formulaLatex).toContain('V=\\int_0^h A');
    expect(topic.formulaLatex).toContain('\\frac{a^2h}{3}');
    expect(() => katex.renderToString(topic.formulaLatex, { throwOnError: true, strict: 'error', displayMode: true })).not.toThrow();
    expect(topic.examples[0].answer).toContain('48 cm³');
    expect(topic.conditions.join(' ')).toContain('不扩展表面积、棱台、一般棱锥、旋转体、斜切面或其他积分');
    expect(topic.conditions.join(' ')).toContain('课程映射与人工审核待定');
    expect(topic.sources.map(({ url }) => url)).toEqual([
      'https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing',
    ]);
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
  });

  it('登记到 senior-math topics，并保留唯一专题 ID', async () => {
    const { seniorMathTopics } = await import('./topics');
    const registered = seniorMathTopics.find(({ id }) => id === topic.id);
    expect(registered).toEqual(topic);
    expect(seniorMathTopics.filter(({ id }) => id === topic.id)).toHaveLength(1);
  });
});
