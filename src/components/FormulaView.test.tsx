import { render, screen, waitFor } from '@testing-library/react';
import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { topics } from '../data/topics';
import { juniorMathTopics } from '../data/junior-math/topics';
import { seniorParabolaStandardFormTopic } from '../data/senior-math/parabola.topic';
import { seniorPhysicsTopics } from '../data/senior-physics/topics';
import { FormulaView } from './FormulaView';

describe('FormulaView', () => {
  it('按需加载 KaTeX 并将 LaTeX 公式渲染为数学标记', async () => {
    const { container } = render(<FormulaView formula="s=vt" />);
    expect(screen.getByLabelText('公式：s=vt')).toBeInTheDocument();
    await waitFor(() => expect(container.querySelector('.katex')).toBeInTheDocument());
    expect(container.querySelector('.katex-display')).toBeInTheDocument();
  });

  it('算术平均数主公式中的 x̄ 保留可见上横线', async () => {
    const topic = topics.find(({ id }) => id === 'primary-average-meaning');
    expect(topic).toBeDefined();
    if (!topic) return;
    const { container } = render(<FormulaView formula={topic.formulaLatex} />);
    await waitFor(() => expect(container.querySelector('.katex-accent .accent-body')).toBeInTheDocument());
    expect(container.querySelector('.katex-error')).not.toBeInTheDocument();
  });

  it('全站主题公式均保留反斜杠且不会生成 KaTeX 错误标记', () => {
    for (const topic of topics) {
      expect(topic.formulaLatex, `${topic.id} 不应含由字符串转义产生的控制字符`).not.toMatch(/[\u0000-\u0009\u000B-\u000C\u000E-\u001F\u007F]/);
      const html = katex.renderToString(topic.formulaLatex, { displayMode: true, throwOnError: false, trust: false });
      expect(html, topic.id).not.toContain('katex-error');
    }
  });

  it('基础公式中的 LaTeX 命令在源字符串中完整保留', () => {
    const formulas = new Map(topics.map((topic) => [topic.id, topic.formulaLatex]));
    const requiredCommands = new Map([
      ['junior-mixed-series-parallel-circuit', [String.raw`\left`, String.raw`\frac`, String.raw`\quad`]],
      ['junior-hookes-law', [String.raw`\qquad`]],
      ['senior-two-fair-dice-sum-distribution', [String.raw`\frac`, String.raw`\min`, String.raw`\ldots`]],
      ['senior-geometric-first-head', [String.raw`\quad`]],
    ]);

    for (const [topicId, commands] of requiredCommands) {
      const formula = formulas.get(topicId);
      expect(formula, topicId).toBeDefined();
      for (const command of commands) expect(formula, `${topicId} should retain ${command}`).toContain(command);
    }
  });

  it('阶段三首批公式均可由 KaTeX 渲染且不产生错误标记', async () => {
    for (const topic of juniorMathTopics) {
      const { container, unmount } = render(<FormulaView formula={topic.formulaLatex} />);
      await waitFor(() => expect(container.querySelector('.katex'), topic.id).toBeInTheDocument());
      expect(container.querySelector('.katex-error'), topic.id).not.toBeInTheDocument();
      unmount();
    }
  });

  it('抛物线标准方程的 LaTeX 可渲染而非显示转义错误', async () => {
    const { container } = render(<FormulaView formula={seniorParabolaStandardFormTopic.formulaLatex} />);
    await waitFor(() => expect(container.querySelector('.katex')).toBeInTheDocument());
    expect(container.querySelector('.katex-error')).not.toBeInTheDocument();
    expect(container.textContent).toContain('准线');
  });

  it('匀强电场电势的 Delta 命令完整渲染为公式', async () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-uniform-electric-potential');
    expect(topic).toBeDefined();
    if (!topic) return;
    const { container } = render(<FormulaView formula={topic.formulaLatex} />);
    await waitFor(() => expect(container.querySelector('.katex')).toBeInTheDocument());
    expect(container.querySelector('.katex-error')).not.toBeInTheDocument();
    expect(container.querySelector('.katex')).toHaveTextContent('ΔV');
    expect(container.querySelector('.katex')).toHaveTextContent('ΔU');
  });
});
