import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { seniorSquarePyramidParallelSectionTopic as topic } from './square-pyramid-parallel-section.topic';

describe('正四棱锥平行截面专题数据', () => {
  it('保留草稿状态、专题边界与参数配置', () => {
    expect(topic.id).toBe('senior-square-pyramid-parallel-section');
    expect(topic.animationType).toBe('square-pyramid-parallel-section-3d');
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
    expect(topic.parameters.map(({ key, min, max, initial }) => [key, min, max, initial])).toEqual([
      ['side', 1, 10, 6], ['height', 1, 10, 4],
    ]);
    expect(topic.conditions.join(' ')).toContain('退化为顶点');
    expect(topic.conditions.join(' ')).toContain('不讨论斜截面、棱台、积分或体积');
  });
  it('显示可渲染公式及公开参考来源', () => {
    expect(() => katex.renderToString(topic.formulaLatex, { throwOnError: true, strict: 'error', displayMode: true })).not.toThrow();
    expect(topic.sources.map(source => source.url)).toEqual(expect.arrayContaining([
      'https://mathworld.wolfram.com/Pyramid.html',
      'https://mathworld.wolfram.com/SquarePyramid.html',
      'https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing',
    ]));
  });
});
