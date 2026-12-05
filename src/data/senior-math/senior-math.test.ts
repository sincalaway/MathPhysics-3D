import { describe, expect, it } from 'vitest';
import { seniorMathDirectory } from './curriculum';
import { seniorMathTopics } from './topics';
import { arithmeticSequence, arithmeticSequenceSum, arithmeticTerm, exponentialValue, unitCircleCoordinates } from '../../lib/seniorMath';
import { dotProduct, vectorAngleDegrees } from '../../lib/planeVector';

const officialNotice = 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html';

describe('阶段四高中数学首批内容', () => {
  it('路线列出四个首批主题且不作全国统一年级映射', () => {
    expect(seniorMathDirectory.firstSet).toEqual(['三角函数：单位圆表示', '数列：等差通项与前 n 项和', '函数与模型：指数函数增长与衰减图像', '平面向量：坐标与数量积']);
    expect(seniorMathDirectory.note).toContain('不把主题绑定到全国统一的年级');
    expect(seniorMathDirectory.laterAreas).toContain('导数与积分基础');
  });

  it('四条高中数学记录均有教育部来源并保持草稿状态', () => {
    expect(seniorMathTopics.map((topic) => topic.id)).toEqual([
      'senior-unit-circle-trigonometry',
      'senior-arithmetic-sequence',
      'senior-exponential-function-growth',
      'senior-plane-vector-dot-product',
    ]);
    expect(seniorMathTopics.map((topic) => topic.animationType)).toEqual(['unit-circle-2d', 'arithmetic-sequence-2d', 'exponential-function-2d', 'plane-vector-dot-product-2d']);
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

  it('指数函数模型遵守一般底数边界并覆盖增长、衰减演示数值', () => {
    expect(exponentialValue(2, 3)).toBe(8);
    expect(exponentialValue(3, -2)).toBeCloseTo(1 / 9, 12);
    expect(exponentialValue(4, 0)).toBe(1);
    expect(exponentialValue(0.25, 2)).toBeCloseTo(0.0625, 12);
    expect(exponentialValue(0.5, -2)).toBe(4);
    expect(() => exponentialValue(0, 2)).toThrow(RangeError);
    expect(() => exponentialValue(1, 2)).toThrow(RangeError);
    expect(() => exponentialValue(-2, 2)).toThrow(RangeError);
    const exponential = seniorMathTopics[2];
    expect(exponential.conditions.join(' ')).toContain('a>0 且 a≠1');
    expect(exponential.conditions.join(' ')).toContain('a=0.25、0.5、0.75、2、3、4');
    expect(exponential.reviewStatus).toBe('draft');
    expect(exponential.lastReviewed).toBeNull();
    expect(exponential.parameters[0]).toMatchObject({ key: 'base', label: '底数 a（增长/衰减）', min: 0.25, max: 4, step: 0.25, initial: 3, unit: '' });
    expect(exponential.parameters[0].choices?.map((choice) => choice.value)).toEqual([0.25, 0.5, 0.75, 2, 3, 4]);
    expect(exponential.parameters[0].choices?.map((choice) => choice.value)).not.toContain(1);
  });

  it('单位圆角度制计算和等差数列首末项求和数值自洽', () => {
    expect(unitCircleCoordinates(0)).toEqual({ x: 1, y: 0 });
    expect(unitCircleCoordinates(90)).toEqual({ x: 0, y: 1 });
    expect(unitCircleCoordinates(180)).toEqual({ x: -1, y: 0 });
    expect(arithmeticTerm(3, 2, 6)).toBe(13);
    expect(arithmeticSequence(3, 2, 6)).toEqual([3, 5, 7, 9, 11, 13]);
    expect(arithmeticSequenceSum(3, 13, 6)).toBe(48);
    expect(arithmeticSequenceSum(2, 14, 5)).toBe(40);
    expect(seniorMathTopics.map((topic) => topic.exercises[0].answer)).toEqual(['1', '40', '0.0625', '1']);
  });
  it('数量积专题保持边界声明、来源和默认例题自洽', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-plane-vector-dot-product');
    expect(topic).toBeDefined();
    expect(topic?.parameters).toHaveLength(4);
    expect(topic?.parameters.every((parameter) => parameter.min === -5 && parameter.max === 5 && parameter.step === 1)).toBe(true);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      officialNotice,
      'https://openstax.org/books/precalculus-2e/pages/8-8-vectors',
      'https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product',
    ]);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(topic?.formulaLatex).toContain('\\vec u');
    expect(topic?.formulaLatex).toContain('\\vec v');
    expect(topic?.formulaLatex).not.toContain('\v');
    expect(topic?.conditions.join(' ')).toContain('分量形式 u·v=ac+bd');
    expect(dotProduct({ x: 1, y: 2 }, { x: 3, y: -1 })).toBe(1);
    expect(vectorAngleDegrees({ x: 0, y: 0 }, { x: 1, y: 0 })).toBeNull();
    expect(topic?.conditions.join(' ')).toContain('零向量');
  });
});
