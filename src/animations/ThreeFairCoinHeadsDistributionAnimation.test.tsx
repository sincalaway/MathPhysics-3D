import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThreeFairCoinHeadsDistributionAnimation from './ThreeFairCoinHeadsDistributionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('三次公平抛硬币正面次数二项分布专属动画', () => {
  it('展示 X=0,1,2,3 的计数 1、3、3、1 与精确概率', () => {
    render(<ThreeFairCoinHeadsDistributionAnimation {...props} progress={0.4} />);
    const stage = screen.getByTestId('three-coin-heads-stage');
    expect(stage.querySelectorAll('g[data-distribution-value]')).toHaveLength(4);
    expect([...stage.querySelectorAll('g[data-distribution-value]')].map((node) => node.getAttribute('data-favorable-count'))).toEqual(['1', '3', '3', '1']);
    expect([...stage.querySelectorAll('g[data-distribution-value]')].map((node) => node.getAttribute('data-probability'))).toEqual(['1/8', '3/8', '3/8', '1/8']);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('P(X=k)=C(3,k)(1/2)^3'));
  });

  it('进度高亮 X=0 到 X=3 且保持概率总和', () => {
    const { rerender } = render(<ThreeFairCoinHeadsDistributionAnimation {...props} progress={0} />);
    const stage = screen.getByTestId('three-coin-heads-stage');
    expect(stage).toHaveAttribute('data-current-value', '0');
    rerender(<ThreeFairCoinHeadsDistributionAnimation {...props} progress={1} />);
    expect(stage).toHaveAttribute('data-current-value', '3');
    expect(stage.textContent).toContain('1/8 + 3/8 + 3/8 + 1/8 = 1');
  });
});
