import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThreeFairCoinHeadsCumulativeAnimation from './ThreeFairCoinHeadsCumulativeAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('三次公平硬币正面次数累积分布专属动画', () => {
  it('显示八个等可能序列、四个概率组、四次跳跃与完整阶梯', () => {
    render(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} />);
    const stage = screen.getByTestId('three-fair-coin-cdf-stage');
    expect(stage.querySelectorAll('g[data-coin-sequence]')).toHaveLength(8);
    expect(stage.querySelectorAll('g[data-cdf-heads]')).toHaveLength(4);
    expect(stage.querySelectorAll('g[data-cdf-point]')).toHaveLength(4);
    expect(stage.querySelectorAll('circle[data-open-before]')).toHaveLength(4);
    expect(stage.querySelectorAll('circle[data-closed-at]')).toHaveLength(4);
    expect(stage.querySelector('[data-testid="three-coin-cdf-staircase"]')).toHaveAttribute('d', expect.stringContaining('M 170 560 H 302'));
    expect(stage).toHaveAttribute('data-current-interval', 'x≥3');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '8');
    expect(screen.getByRole('img', { name: /F\(x\)=P\(X≤x\)/ })).toHaveAttribute('aria-label', expect.stringContaining('1≤x<2：F(x)=1/2'));
    expect(screen.getByText(/区间：x<0/)).toBeInTheDocument();
  });

  it('在四个整数端点展示右连续累计概率并包含当前阈值', () => {
    render(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} />);
    const stage = screen.getByTestId('three-fair-coin-cdf-stage');
    expect(stage.querySelector('g[data-cdf-point="0"]')).toHaveAttribute('data-after-count', '1');
    expect(stage.querySelector('g[data-cdf-point="1"]')).toHaveAttribute('data-after-count', '4');
    expect(stage.querySelector('g[data-cdf-point="2"]')).toHaveAttribute('data-after-count', '7');
    expect(stage.querySelector('g[data-cdf-point="3"]')).toHaveAttribute('data-after-count', '8');
    expect(stage.querySelector('g[data-cdf-heads="0"]')).toHaveAttribute('data-cumulative-probability', '1/8');
    expect(stage.querySelector('g[data-cdf-heads="1"]')).toHaveAttribute('data-cumulative-probability', '1/2');
    expect(stage.querySelector('g[data-cdf-heads="2"]')).toHaveAttribute('data-cumulative-probability', '7/8');
    expect(stage.querySelector('g[data-cdf-heads="3"]')).toHaveAttribute('data-cumulative-probability', '1');
  });

  it('进度从 x<0 的零概率状态逐项累计至 x=3 的全部八个序列', () => {
    const { rerender } = render(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('three-fair-coin-cdf-stage');
    expect(stage).toHaveAttribute('data-current-interval', 'x<0');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '0');
    expect(stage).toHaveAttribute('data-completed-jump-count', '0');
    expect(stage.querySelectorAll('g[data-coin-sequence][data-included="true"]')).toHaveLength(0);

    rerender(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} progress={0.2} />);
    expect(stage).toHaveAttribute('data-current-interval', '0≤x<1');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '1');
    expect(stage.querySelectorAll('g[data-coin-sequence][data-included="true"]')).toHaveLength(1);

    rerender(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-current-interval', '1≤x<2');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '4');
    expect(stage.querySelectorAll('g[data-coin-sequence][data-included="true"]')).toHaveLength(4);

    rerender(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} progress={1} />);
    expect(stage).toHaveAttribute('data-current-interval', 'x≥3');
    expect(stage).toHaveAttribute('data-completed-jump-count', '4');
    expect(stage.querySelectorAll('g[data-coin-sequence][data-included="true"]')).toHaveLength(8);
  });

  it('以文本和键盘可达舞台说明 ≤、空实心点与公平独立假设', () => {
    render(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} progress={0} />);
    expect(screen.getByRole('region', { name: /使用左右方向键横向查看/ })).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('F(x)=P(X≤x)'));
    expect(screen.getByText(/实心点按 F\(x\)=P\(X≤x\) 包含阈值点/)).toBeInTheDocument();
    expect(screen.getByText('F(x) = P(X ≤ x)')).toBeInTheDocument();
  });

  it('非有限或越界播放进度被限制在首尾状态', () => {
    const { rerender } = render(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} progress={Number.NaN} />);
    const stage = screen.getByTestId('three-fair-coin-cdf-stage');
    expect(stage).toHaveAttribute('data-current-interval', 'x<0');
    rerender(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} progress={Infinity} />);
    expect(stage).toHaveAttribute('data-current-interval', 'x<0');
    rerender(<ThreeFairCoinHeadsCumulativeAnimation {...baseProps} progress={2} />);
    expect(stage).toHaveAttribute('data-current-interval', 'x≥3');
  });
});
