import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import WholeFromPercentAnimation from './WholeFromPercentAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('WholeFromPercentAnimation', () => {
  it('显示默认 30 kg、50% 以及 60 kg', () => {
    render(<WholeFromPercentAnimation {...baseProps} />);
    expect(screen.getByTestId('whole-percent-stage')).toHaveTextContent('基准量 N = 60 kg');
    expect(screen.getByTestId('whole-percent-readout')).toHaveTextContent('60 kg');
    expect(screen.getByRole('img', { name: /30 千克是基准量的 50%.*基准量为 60 千克/ })).toBeInTheDocument();
  });

  it.each([
    [{ part: 100, percent: 10 }, '1000 kg'],
    [{ part: 10, percent: 200 }, '5 kg'],
    [{ part: 10, percent: 150 }, '≈6.67 kg'],
    [{ part: 10, percent: 160 }, '6.25 kg'],
  ])('覆盖端点、超100%与循环小数：%o', (params, expected) => {
    render(<WholeFromPercentAnimation {...baseProps} params={params} />);
    expect(screen.getByTestId('whole-percent-readout')).toHaveTextContent(expected);
  });

  it('只在确有舍入时使用一个约等号', () => {
    const { rerender } = render(<WholeFromPercentAnimation {...baseProps} params={{ part: 10, percent: 30 }} />);
    expect(screen.getByTestId('whole-percent-division')).toHaveTextContent('10 ÷ 0.3 ≈ 33.33 kg');
    rerender(<WholeFromPercentAnimation {...baseProps} params={{ part: 10, percent: 160 }} />);
    expect(screen.getByTestId('whole-percent-division')).toHaveTextContent('10 ÷ 1.6 = 6.25 kg');
  });

  it('按四阶段逐步显隐结果，初始不显示整体量', () => {
    const { rerender } = render(<WholeFromPercentAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('whole-percent-stage')).toHaveTextContent('第一步');
    expect(screen.getByTestId('whole-percent-readout')).toHaveTextContent('待求');
    expect(screen.queryByTestId('whole-percent-whole-fill')).not.toBeInTheDocument();
    rerender(<WholeFromPercentAnimation {...baseProps} progress={0.25} />);
    expect(screen.getByTestId('whole-percent-stage')).toHaveTextContent('第二步');
    expect(screen.getByTestId('whole-percent-formula')).toHaveTextContent('0.5');
    rerender(<WholeFromPercentAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByTestId('whole-percent-stage')).toHaveTextContent('第三步');
    expect(screen.getByTestId('whole-percent-division')).toHaveTextContent('30 ÷ 0.5');
    rerender(<WholeFromPercentAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('whole-percent-whole-fill')).toBeInTheDocument();
  });

  it('将非法和越界参数吸附到有效的 10 步长范围', () => {
    const { rerender } = render(<WholeFromPercentAnimation {...baseProps} params={{ part: 1, percent: 1 }} />);
    expect(screen.getByTestId('whole-percent-readout')).toHaveTextContent('10 kg');
    rerender(<WholeFromPercentAnimation {...baseProps} params={{ part: 999, percent: 999 }} />);
    expect(screen.getByTestId('whole-percent-readout')).toHaveTextContent('100 kg');
    expect(screen.getByTestId('whole-percent-readout')).toHaveTextContent('50 kg');
  });
});
