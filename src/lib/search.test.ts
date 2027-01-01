import { describe, expect, it } from 'vitest';
import { topics } from '../data/topics';
import { searchTopics } from './search';

describe('searchTopics', () => {
  it('空查询返回全部知识点', () => {
    expect(searchTopics(topics, '  ')).toHaveLength(topics.length);
  });

  it('支持中文标题与学科章节检索', () => {
    expect(searchTopics(topics, '长方体').map((topic) => topic.id)).toEqual(['cuboid-volume']);
    expect(searchTopics(topics, '机械运动').map((topic) => topic.id)).toEqual(['uniform-motion']);
  });

  it('支持搜索公式和变量符号', () => {
    expect(searchTopics(topics, 's=vt').map((topic) => topic.id)).toEqual(['uniform-motion']);
    expect(searchTopics(topics, '斜率').map((topic) => topic.id)).toEqual(['linear-function', 'senior-quadratic-secant-tangent-derivative']);
  });

  it('支持按小学数学常见年级范围搜索', () => {
    expect(searchTopics(topics, '三至四年级').map((topic) => topic.id)).toEqual([
      'primary-fraction-comparison',
      'primary-rectangle-area',
      'primary-decimal-number-line',
      'primary-decimal-place-value',
    ]);
  });

  it('支持检索小数位值、百分之一与千分位主题', () => {
    expect(searchTopics(topics, '百分之一').map((topic) => topic.id)).toEqual(['primary-decimal-addition', 'primary-decimal-subtraction', 'primary-decimal-subtraction-thousandths', 'primary-decimal-place-value', 'primary-decimal-times-integer', 'primary-decimal-times-decimal', 'primary-decimal-integer-division']);
    expect(searchTopics(topics, '位值').map((topic) => topic.id)).toEqual(['primary-number-composition', 'primary-decimal-addition', 'primary-decimal-addition-thousandths', 'primary-decimal-subtraction', 'primary-decimal-subtraction-thousandths', 'primary-decimal-place-value', 'primary-decimal-times-integer', 'primary-decimal-times-integer-thousandths', 'primary-decimal-times-decimal', 'primary-decimal-integer-division']);
    expect(searchTopics(topics, '千分位').map((topic) => topic.id)).toEqual(['primary-decimal-addition-thousandths', 'primary-decimal-subtraction-thousandths', 'primary-decimal-times-integer-thousandths']);
    expect(searchTopics(topics, '小数除以整数').map((topic) => topic.id)).toEqual(['primary-decimal-integer-division']);
  });

  it('支持检索小数加法的位数对齐与进位主题', () => {
    expect(searchTopics(topics, '小数加法').map((topic) => topic.id)).toEqual(['primary-decimal-addition', 'primary-decimal-addition-thousandths']);
    expect(searchTopics(topics, '进位').map((topic) => topic.id)).toContain('primary-decimal-addition');
    expect(searchTopics(topics, '数位对齐').map((topic) => topic.id)).toEqual(['primary-decimal-addition', 'primary-decimal-addition-thousandths', 'primary-decimal-subtraction', 'primary-decimal-subtraction-thousandths']);
  });

  it('支持检索比的意义、比值与动画符号', () => {
    expect(searchTopics(topics, '比的意义').map((topic) => topic.id)).toEqual(['primary-ratio-meaning']);
    expect(searchTopics(topics, '红球计数').map((topic) => topic.id)).toEqual(['primary-ratio-meaning']);
    expect(searchTopics(topics, 'a:b').map((topic) => topic.id)).toEqual(['primary-ratio-meaning', 'primary-proportion-solving']);
  });
});
