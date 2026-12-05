import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NegativeBinomialSecondHeadAnimation from './NegativeBinomialSecondHeadAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('公平硬币第二次正面负二项专属动画', () => {
  it('显示第二次正面路径集合、对应点概率和无限尾部', () => {
    const { container } = render(<NegativeBinomialSecondHeadAnimation {...baseProps} />);
    const stage = container.querySelector('[data-testid="negative-binomial-second-head-stage"]');
    expect(stage).toHaveAttribute('data-current-n', '7');
    expect(stage?.querySelectorAll('g[data-negative-binomial-n]')).toHaveLength(6);
    expect(stage?.querySelector('[data-testid="negative-binomial-tail-bucket"]')).toHaveAttribute('data-tail-probability', '1/16');
    expect(stage?.querySelector('[data-testid="negative-binomial-current-paths"]')).toHaveAttribute('data-path-count', '6');
    expect(screen.getByRole('img', { name: /第二次正面等待时间的负二项分布.*当前n=7.*点概率3\/64/ })).toBeInTheDocument();
    expect(screen.getByText('P(N=7) = 3/64')).toBeInTheDocument();
    expect(screen.getByText('6 条路径 × 1/128')).toBeInTheDocument();
  });

  it('动画进度映射到有限窗口内的目标试验编号', () => {
    const { container, rerender } = render(<NegativeBinomialSecondHeadAnimation {...baseProps} progress={0} />);
    const stage = container.querySelector('[data-testid="negative-binomial-second-head-stage"]');
    expect(stage).toHaveAttribute('data-current-n', '2');
    rerender(<NegativeBinomialSecondHeadAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-current-n', '5');
    expect(stage).toHaveAttribute('data-current-probability', '1/8');
    expect(stage).toHaveAttribute('data-current-cumulative', '13/16');
    expect(stage).toHaveAttribute('data-current-tail', '3/16');
  });
});
