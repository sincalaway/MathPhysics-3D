import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TwoFairCoinHeadsDistributionAnimation from './TwoFairCoinHeadsDistributionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('两次公平抛硬币正面次数二项分布专属动画', () => {
  it('展示 X=0,1,2 的计数 1、2、1 与精确概率', () => {
    render(<TwoFairCoinHeadsDistributionAnimation {...props} progress={0.4} />);
    const stage = screen.getByTestId('two-coin-heads-stage');
    expect(stage.querySelectorAll('g[data-distribution-value]')).toHaveLength(3);
    expect(stage.querySelector('g[data-distribution-value="0"]')).toHaveAttribute('data-favorable-count', '1');
    expect(stage.querySelector('g[data-distribution-value="1"]')).toHaveAttribute('data-favorable-count', '2');
    expect(stage.querySelector('g[data-distribution-value="2"]')).toHaveAttribute('data-favorable-count', '1');
    expect(stage.querySelector('g[data-distribution-value="0"]')).toHaveAttribute('data-probability', '1/4');
    expect(stage.querySelector('g[data-distribution-value="1"]')).toHaveAttribute('data-probability', '1/2');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('Ω={HH,HT,TH,TT}'));
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('P(X=k)=C(2,k)(1/2)^2'));
  });

  it('进度高亮 X=0 到 X=2 且保持概率总和', () => {
    const { rerender } = render(<TwoFairCoinHeadsDistributionAnimation {...props} progress={0} />);
    const stage = screen.getByTestId('two-coin-heads-stage');
    expect(stage).toHaveAttribute('data-current-value', '0');
    rerender(<TwoFairCoinHeadsDistributionAnimation {...props} progress={1} />);
    expect(stage).toHaveAttribute('data-current-value', '2');
    expect(stage.textContent).toContain('1/4 + 1/2 + 1/4 = 1');
  });
});
