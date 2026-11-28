import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PercentMeaningAnimation from './PercentMeaningAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

function cells() {
  return screen.getAllByTestId('percent-grid-cell');
}

describe('百分数的意义百分格动画', () => {
  it('默认目标为 34%，显示三种等价表示和 100 格模型', () => {
    render(<PercentMeaningAnimation {...props} />);
    expect(screen.getByRole('img', { name: /目标 34%.*当前 34%/ })).toBeInTheDocument();
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('34/100');
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('0.34');
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('34%');
    expect(cells()).toHaveLength(100);
    expect(cells().filter((cell) => cell.getAttribute('data-filled') === 'true')).toHaveLength(34);
    expect(cells().filter((cell) => cell.getAttribute('data-filled') === 'false')).toHaveLength(66);
  });

  it.each([
    [0, '0%', 0],
    [100, '100%', 100],
  ] as const)('支持目标百分数端点 %#', (targetPercent, percent, filled) => {
    render(<PercentMeaningAnimation {...props} params={{ targetPercent }} />);
    expect(screen.getByRole('img', { name: new RegExp(`目标 ${percent}.*当前 ${percent}`) })).toBeInTheDocument();
    expect(cells().filter((cell) => cell.getAttribute('data-filled') === 'true')).toHaveLength(filled);
    expect(screen.getByTestId('percent-readout')).toHaveTextContent(percent);
  });

  it.each([
    [0, 0],
    [0.49, 16],
    [0.5, 17],
    [1, 34],
  ] as const)('按进度 floor(targetPercent×progress) 逐格填充 %#', (progress, filled) => {
    render(<PercentMeaningAnimation {...props} progress={progress} />);
    expect(cells().filter((cell) => cell.getAttribute('data-filled') === 'true')).toHaveLength(filled);
    expect(screen.getByTestId('percent-readout')).toHaveTextContent(`当前百分数${filled}%`);
  });

  it('对参数进行整数化和 0..100 截断，且不改变固定 100 格结构', () => {
    const { rerender } = render(<PercentMeaningAnimation {...props} params={{ targetPercent: 101.8 }} progress={1.2} />);
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('100%');
    expect(cells()).toHaveLength(100);

    rerender(<PercentMeaningAnimation {...props} params={{ targetPercent: -4.2 }} progress={1} />);
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('0%');
    expect(cells().filter((cell) => cell.getAttribute('data-filled') === 'true')).toHaveLength(0);
  });

  it('将负数、超 1 和非有限进度安全限制在 0..1', () => {
    const { rerender } = render(<PercentMeaningAnimation {...props} params={{ targetPercent: 90 }} progress={-1} />);
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('当前百分数0%');
    rerender(<PercentMeaningAnimation {...props} params={{ targetPercent: 90 }} progress={Number.NaN} />);
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('当前百分数0%');
    rerender(<PercentMeaningAnimation {...props} params={{ targetPercent: 90 }} progress={2} />);
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('当前百分数90%');
  });
});
