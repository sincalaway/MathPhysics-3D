import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TwoFairCoinHeadsVarianceAnimation from './TwoFairCoinHeadsVarianceAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('两次公平抛硬币正面次数方差与标准差专属动画', () => {
  it('显示 HH、HT、TH、TT 并按 1、2、1 个结果分组', () => {
    render(<TwoFairCoinHeadsVarianceAnimation {...props} progress={1} />);
    const stage = screen.getByTestId('two-fair-coin-variance-stage');
    expect(stage.querySelectorAll('g[data-variance-heads]')).toHaveLength(3);
    expect(stage.querySelectorAll('g[data-coin-outcome]')).toHaveLength(4);
    expect(stage.querySelector('g[data-variance-heads="0"]')).toHaveAttribute('data-favorable-count', '1');
    expect(stage.querySelector('g[data-variance-heads="1"]')).toHaveAttribute('data-favorable-count', '2');
    expect(stage.querySelector('g[data-variance-heads="2"]')).toHaveAttribute('data-favorable-count', '1');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('Ω={HH, HT, TH, TT}'));
  });

  it('公开三项平方离差与概率加权贡献，包括中间的零贡献', () => {
    render(<TwoFairCoinHeadsVarianceAnimation {...props} progress={1} />);
    const stage = screen.getByTestId('two-fair-coin-variance-stage');
    expect(stage.querySelector('g[data-variance-heads="0"]')).toHaveAttribute('data-raw-variance-contribution', '1/4');
    expect(stage.querySelector('g[data-variance-heads="1"]')).toHaveAttribute('data-raw-variance-contribution', '0/4');
    expect(stage.querySelector('g[data-variance-heads="2"]')).toHaveAttribute('data-raw-variance-contribution', '1/4');
    expect(screen.getByTestId('two-fair-coin-variance-readout')).toHaveTextContent('Var(X) = 2/4 = 1/2 = 0.5');
    expect(screen.getByTestId('two-fair-coin-variance-readout')).toHaveTextContent('σₓ = √(1/2) = √2/2 ≈ 0.7071');
  });

  it('进度端点与中途状态准确累计方差贡献', () => {
    const { rerender } = render(<TwoFairCoinHeadsVarianceAnimation {...props} progress={0} />);
    const stage = screen.getByTestId('two-fair-coin-variance-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '0');
    rerender(<TwoFairCoinHeadsVarianceAnimation {...props} progress={0.5} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '1');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '1');
    expect(stage).toHaveAttribute('data-current-heads-count', '1');
    rerender(<TwoFairCoinHeadsVarianceAnimation {...props} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '2');
    expect(stage).toHaveAttribute('data-final-variance', '0.5');
    expect(stage).toHaveAttribute('data-final-standard-deviation', String(Math.sqrt(0.5)));
  });

  it('辅助技术标签说明理论分布、二项公式核验和标准差不是单次结果', () => {
    render(<TwoFairCoinHeadsVarianceAnimation {...props} progress={0.4} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('2×1/2×1/2=1/2'));
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('标准差不是单次结果'));
    expect(screen.getByRole('region')).toHaveAttribute('tabIndex', '0');
  });
});
