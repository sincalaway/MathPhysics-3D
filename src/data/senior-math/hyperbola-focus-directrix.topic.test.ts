import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorHyperbolaFocusDirectrixTopic } from './hyperbola-focus-directrix.topic';

describe('双曲线焦点—准线距离比专题数据', () => {
  it('符合主题结构、明确分支配对并保持草稿未审核', () => {
    const parsed = TopicSchema.parse(seniorHyperbolaFocusDirectrixTopic);

    expect(parsed.id).toBe('senior-hyperbola-focus-directrix-eccentricity');
    expect(parsed.reviewStatus).toBe('draft');
    expect(parsed.lastReviewed).toBeNull();
    expect(parsed.relatedTopics).toEqual(['senior-hyperbola-standard-form', 'senior-hyperbola-eccentricity']);
    expect(parsed.conditions.join(' ')).toContain('不能把另一支的焦点或准线任意替换');
    expect(parsed.derivation.join(' ')).toContain('PF/PD=e');
    expect(parsed.sources.map((source) => source.url)).toContain('https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections');
    expect(parsed.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates');
  });
});
