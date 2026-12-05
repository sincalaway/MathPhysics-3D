import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorEllipseFocusDirectrixTopic } from './ellipse-focus-directrix.topic';

describe('椭圆焦点—准线距离比专题数据', () => {
  it('符合主题结构，限定非圆标准椭圆并保持草稿未审核', () => {
    const parsed = TopicSchema.parse(seniorEllipseFocusDirectrixTopic);
    expect(parsed.id).toBe('senior-ellipse-focus-directrix-eccentricity');
    expect(parsed.animationType).toBe('ellipse-focus-directrix-2d');
    expect(parsed.reviewStatus).toBe('draft');
    expect(parsed.lastReviewed).toBeNull();
    expect(parsed.relatedTopics).toEqual(['senior-ellipse-standard-form', 'senior-ellipse-eccentricity']);
    expect(parsed.conditions.join(' ')).toContain('0<e<1');
    expect(parsed.conditions.join(' ')).toContain('圆被排除');
    expect(parsed.conditions.join(' ')).toContain('没有平移或旋转');
    expect(parsed.derivation.join(' ')).toContain('PF/PD=e');
    expect(parsed.examples[0].answer).toContain('3/5=e');
    expect(parsed.exercises[0].answer).toContain('1/2=e');
    expect(parsed.sources.some((source) => source.url === 'https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections')).toBe(true);
    expect(parsed.sources.some((source) => source.url === 'https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates')).toBe(true);
  });
});
