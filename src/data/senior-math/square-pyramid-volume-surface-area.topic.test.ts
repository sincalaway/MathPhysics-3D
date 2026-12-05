import { describe, expect, it } from 'vitest';
import { seniorSquarePyramidVolumeSurfaceAreaTopic as topic } from './square-pyramid-volume-surface-area.topic';

describe('正四棱锥专题', () => {
  it('注册正确公式、范围、来源和默认例题', () => {
    expect(topic.id).toBe('senior-square-pyramid-volume-surface-area');
    expect(topic.animationType).toBe('square-pyramid-volume-surface-area-3d');
    expect(topic.formulaLatex).toContain('V=\\frac{a^2h}{3}');
    expect(topic.conditions.join(' ')).toContain('不扩展到斜四棱锥、一般四棱锥或棱台');
    expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
      'https://mathworld.wolfram.com/SquarePyramid.html',
      'https://www.mathwords.com/s/square_pyramid.htm',
      'https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing',
    ]));
    expect(topic.parameters.map(({ key }) => key)).toEqual(['side', 'height']);
    expect(topic.examples[0].answer).toContain('V=48 cm³');
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
  });
});
