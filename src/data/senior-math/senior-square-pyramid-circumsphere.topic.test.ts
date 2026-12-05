import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { seniorSquarePyramidCircumsphereTopic as topic } from './senior-square-pyramid-circumsphere.topic';

describe('正四棱锥外接球专题数据', () => {
  it('保留范围、来源边界、默认值和草稿状态', () => {
    expect(topic.id).toBe('senior-square-pyramid-circumsphere');
    expect(topic.animationType).toBe('senior-square-pyramid-circumsphere-2d');
    expect(topic.parameters.map(({ key }) => key)).toEqual(['side', 'height']);
    expect(topic.parameters.map(({ min, max }) => [min, max])).toEqual([[2, 10], [1, 10]]);
    expect(topic.formulaLatex).toContain('a^2/2');
    expect(() => katex.renderToString(topic.formulaLatex, { throwOnError: true, strict: 'error', displayMode: true })).not.toThrow();
    expect(topic.conditions.join(' ')).toContain('不加入内切球');
    expect(topic.conditions.join(' ')).toContain('不声称所列来源直接给出外接球式');
    expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining(['https://mathworld.wolfram.com/SquarePyramid.html', 'https://www.mathwords.com/s/square_pyramid.htm']));
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
  });
});
