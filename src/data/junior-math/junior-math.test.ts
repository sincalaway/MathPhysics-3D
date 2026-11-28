import { describe, expect, it } from 'vitest';
import { juniorMathGrades } from './curriculum';
import { juniorMathTopics } from './topics';

const officialPdf = 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf';

describe('阶段三初中数学首批内容', () => {
  it('目录列出七至九年级，并将其标为第四学段的参考编排', () => {
    expect(juniorMathGrades.map((grade) => grade.grade)).toEqual(['七年级', '八年级', '九年级']);
    expect(juniorMathGrades.every((grade) => grade.learningBand === '第四学段 · 7–9 年级')).toBe(true);
    expect(juniorMathGrades.every((grade) => grade.focusAreas.length >= 3 && grade.plannedTopics.length >= 2)).toBe(true);
  });

  it('首批知识点涵盖函数、方程和几何证明，均有来源且保持草稿', () => {
    expect(juniorMathTopics.map((topic) => topic.id)).toEqual([
      'linear-function',
      'junior-linear-equation',
      'junior-pythagorean-theorem',
      'junior-quadratic-function',
    ]);
    expect(juniorMathTopics.map((topic) => topic.animationType)).toEqual([
      'function-2d',
      'linear-equation-2d',
      'pythagorean-proof-2d',
      'quadratic-function-2d',
    ]);
    for (const topic of juniorMathTopics) {
      expect(topic.stage).toBe('junior');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      expect(topic.grade).toContain('常见编排参考');
      expect(topic.sources.some((source) => source.url === officialPdf)).toBe(true);
      expect(topic.exercises.length).toBeGreaterThan(0);
      expect(topic.variables.length).toBeGreaterThan(0);
      expect(topic.conditions.length).toBeGreaterThan(0);
      expect(topic.derivation.length).toBeGreaterThan(0);
    }
  });

  it('练习结果与逐步推导一致，并注明一次函数和勾股定理的边界', () => {
    const answers = Object.fromEntries(juniorMathTopics.map((topic) => [topic.id, topic.exercises[0].answer]));
    expect(answers).toEqual({
      'linear-function': '5',
      'junior-linear-equation': '5',
      'junior-pythagorean-theorem': '10',
      'junior-quadratic-function': '1',
    });
    expect(juniorMathTopics.find((topic) => topic.id === 'linear-function')?.conditions.join(' ')).toContain('k ≠ 0');
    expect(juniorMathTopics.find((topic) => topic.id === 'junior-linear-equation')?.derivation.join(' ')).toContain('同时除以 a');
    expect(juniorMathTopics.find((topic) => topic.id === 'junior-pythagorean-theorem')?.conditions.join(' ')).toContain('直角三角形');
    const quadratic = juniorMathTopics.find((topic) => topic.id === 'junior-quadratic-function');
    expect(quadratic?.conditions.join(' ')).toContain('a=0');
    expect(quadratic?.sources.some((source) => source.url?.includes('openstax.org'))).toBe(true);
  });

  it('二次函数公式保留 LaTeX 的 quad 命令而不是把反斜杠吞掉', () => {
    const quadratic = juniorMathTopics.find((topic) => topic.id === 'junior-quadratic-function');
    expect(quadratic?.formulaLatex).toBe('y=ax^2+bx+c\\quad(a\\ne 0)');
  });
});
