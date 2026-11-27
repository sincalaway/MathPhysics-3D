import { describe, expect, it } from 'vitest';
import { seniorMathDirectory } from './curriculum';
import { seniorMathTopics } from './topics';
import { arithmeticSequence, arithmeticSequenceSum, arithmeticTerm, unitCircleCoordinates } from '../../lib/seniorMath';

const officialNotice = 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html';

describe('阶段四高中数学首批内容', () => {
  it('路线只突出本轮三角函数和数列首批，不作全国统一年级映射', () => {
    expect(seniorMathDirectory.firstSet).toEqual(['三角函数：单位圆表示', '数列：等差通项与前 n 项和']);
    expect(seniorMathDirectory.note).toContain('不把主题绑定到全国统一的年级');
    expect(seniorMathDirectory.laterAreas).toContain('导数与积分基础');
  });

  it('两条高中数学记录均有教育部来源并保持草稿状态', () => {
    expect(seniorMathTopics.map((topic) => topic.id)).toEqual([
      'senior-unit-circle-trigonometry',
      'senior-arithmetic-sequence',
    ]);
    expect(seniorMathTopics.map((topic) => topic.animationType)).toEqual(['unit-circle-2d', 'arithmetic-sequence-2d']);
    for (const topic of seniorMathTopics) {
      expect(topic.stage).toBe('senior');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      expect(topic.sources.some((source) => source.url === officialNotice)).toBe(true);
      expect(topic.exercises).toHaveLength(1);
      expect(topic.conditions.length).toBeGreaterThan(0);
      expect(topic.derivation.length).toBeGreaterThan(0);
    }
  });

  it('单位圆角度制计算和等差数列首末项求和数值自洽', () => {
    expect(unitCircleCoordinates(0)).toEqual({ x: 1, y: 0 });
    expect(unitCircleCoordinates(90)).toEqual({ x: 0, y: 1 });
    expect(unitCircleCoordinates(180)).toEqual({ x: -1, y: 0 });
    expect(arithmeticTerm(3, 2, 6)).toBe(13);
    expect(arithmeticSequence(3, 2, 6)).toEqual([3, 5, 7, 9, 11, 13]);
    expect(arithmeticSequenceSum(3, 13, 6)).toBe(48);
    expect(arithmeticSequenceSum(2, 14, 5)).toBe(40);
    expect(seniorMathTopics.map((topic) => topic.exercises[0].answer)).toEqual(['1', '40']);
  });
});
