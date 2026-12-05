import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { seniorSquarePyramidInsphereTopic as topic } from './senior-square-pyramid-insphere.topic';

describe('正四棱锥内切球专题数据', () => {
  it('保持建议 ID、滑块范围、来源边界和草稿状态', () => {
    expect(topic.id).toBe('senior-square-pyramid-insphere');
    expect(topic.animationType).toBe('senior-square-pyramid-insphere-2d');
    expect(topic.parameters.map(({ key }) => key)).toEqual(['side', 'height']);
    expect(topic.parameters.map(({ min, max }) => [min, max])).toEqual([[2, 10], [1, 10]]);
    expect(topic.conditions.join(' ')).toContain('±a/2');
    expect(topic.conditions.join(' ')).toContain('±a/√2');
    expect(topic.conditions.join(' ')).toContain('稳定比例');
    expect(() => katex.renderToString(topic.formulaLatex, { throwOnError: true, strict: 'error', displayMode: true })).not.toThrow();
    expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
      'https://mathworld.wolfram.com/SlantHeight.html',
      'https://reference.wolfram.com/language/ref/Insphere.html',
    ]));
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
  });
});
