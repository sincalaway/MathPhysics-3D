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
      'junior-number-line-addition',
      'junior-number-line-subtraction',
    ]);
    expect(juniorMathTopics.map((topic) => topic.animationType)).toEqual([
      'function-2d',
      'linear-equation-2d',
      'pythagorean-proof-2d',
      'quadratic-function-2d',
      'junior-number-line-addition',
      'junior-number-line-subtraction',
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
      'junior-number-line-addition': '-2.5',
      'junior-number-line-subtraction': '-2.5',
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

  it('数轴加法专题使用 a、b 参数并明确第二段进度语义', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-number-line-addition');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toBe('a+b');
    expect(topic?.animationType).toBe('junior-number-line-addition');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: '第一个加数 a', min: -10, max: 10, step: 0.5, initial: -2, unit: '' },
      { key: 'b', label: '第二个加数 b', min: -10, max: 10, step: 0.5, initial: 3, unit: '' },
    ]);
    expect(topic?.derivation.join(' ')).toContain('从 0 到 a');
    expect(topic?.conditions.join(' ')).toContain('进度仅代表第二段路径的位置');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/1-3-add-and-subtract-integers')).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('数轴减法专题展示相反数规则、有限交互范围和有效练习', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-number-line-subtraction');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toBe('a-b=a+(-b)');
    expect(topic?.animationType).toBe('junior-number-line-subtraction');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: '被减数 a', min: -10, max: 10, step: 0.5, initial: -2, unit: '' },
      { key: 'b', label: '减数 b', min: -10, max: 10, step: 0.5, initial: 3, unit: '' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('a−b=a+(−b)');
    expect(topic?.conditions.join(' ')).toContain('不声称提供任意有理数输入');
    expect(topic?.derivation.join(' ')).toContain('b>0 时向左移动');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/1-3-add-and-subtract-integers')).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('ck12.org/cbook'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});
