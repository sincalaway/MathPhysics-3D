import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { juniorMathTopics } from '../data/junior-math/topics';
import { seniorParabolaStandardFormTopic } from '../data/senior-math/parabola.topic';
import { FormulaView } from './FormulaView';

describe('FormulaView', () => {
  it('按需加载 KaTeX 并将 LaTeX 公式渲染为数学标记', async () => {
    const { container } = render(<FormulaView formula="s=vt" />);
    expect(screen.getByLabelText('公式：s=vt')).toBeInTheDocument();
    await waitFor(() => expect(container.querySelector('.katex')).toBeInTheDocument());
    expect(container.querySelector('.katex-display')).toBeInTheDocument();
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
});
