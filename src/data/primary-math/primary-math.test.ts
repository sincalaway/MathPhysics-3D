import { describe, expect, it } from 'vitest';
import { primaryMathGrades } from './curriculum';
import { primaryMathTopics } from './topics';

const officialPdf = 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf';

describe('阶段二小学数学首批内容', () => {
  it('目录覆盖一至六年级，并且明示标准学段而非固定年级规定', () => {
    expect(primaryMathGrades.map((grade) => grade.grade)).toEqual(['一年级', '二年级', '三年级', '四年级', '五年级', '六年级']);
    expect(primaryMathGrades.map((grade) => grade.learningBand)).toEqual([
      '第一学段 · 1–2 年级', '第一学段 · 1–2 年级',
      '第二学段 · 3–4 年级', '第二学段 · 3–4 年级',
      '第三学段 · 5–6 年级', '第三学段 · 5–6 年级',
    ]);
    expect(primaryMathGrades.every((grade) => grade.focusAreas.length >= 3 && grade.plannedTopics.length >= 2)).toBe(true);
  });

  it('首批包含四种不同的专属模型，数据都保留草稿审核状态和官方来源', () => {
    expect(primaryMathTopics.map((topic) => topic.id)).toEqual([
      'primary-fraction-comparison',
      'primary-rectangle-area',
      'primary-triangle-area',
      'primary-parallelogram-area',
    ]);
    expect(new Set(primaryMathTopics.map((topic) => topic.animationType)).size).toBe(4);
    for (const topic of primaryMathTopics) {
      expect(topic.stage).toBe('primary');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      expect(topic.sources.some((source) => source.url === officialPdf)).toBe(true);
      expect(topic.exercises.length).toBeGreaterThan(0);
      expect(topic.variables.length).toBeGreaterThan(0);
      expect(topic.conditions.length).toBeGreaterThan(0);
      expect(topic.derivation.length).toBeGreaterThan(0);
    }
  });

  it('练习答案与逐步算式相符，演示说明突出对应条件', () => {
    const answers = Object.fromEntries(primaryMathTopics.map((topic) => [topic.id, topic.exercises[0].answer]));
    expect(answers).toEqual({
      'primary-fraction-comparison': '7/8',
      'primary-rectangle-area': '21',
      'primary-triangle-area': '20',
      'primary-parallelogram-area': '36',
    });
    expect(primaryMathTopics.find((topic) => topic.id === 'primary-triangle-area')?.conditions.join(' ')).toContain('垂直高度');
    expect(primaryMathTopics.find((topic) => topic.id === 'primary-parallelogram-area')?.conditions.join(' ')).toContain('斜边长度不能直接代替高');
    expect(primaryMathTopics.find((topic) => topic.id === 'primary-rectangle-area')?.conditions.join(' ')).toContain('平方');
  });
});
