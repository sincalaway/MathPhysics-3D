import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FairDieVarianceStandardDeviationAnimation from './FairDieVarianceStandardDeviationAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('公平六面骰方差与标准差专属动画', () => {
  it('显示六个平方偏差贡献、方差单位和末端标准差', () => {
    render(<FairDieVarianceStandardDeviationAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-die-variance-stage');
    expect(stage.querySelectorAll('g[data-outcome]')).toHaveLength(6);
    expect(stage.querySelectorAll('g[data-completed="true"]')).toHaveLength(6);
    expect(screen.getByRole('img', { name: /完整方差为 35\/12 ≈ 2\.9167 点数²，标准差为 √\(35\/12\) ≈ 1\.7078 点数/ })).toBeInTheDocument();
    expect(screen.getByText(/完整为 35\/12 ≈ 2\.9167/)).toBeInTheDocument();
    expect(screen.getByText(/σ = √\(35\/12\) ≈ 1\.7078/)).toBeInTheDocument();
    expect(screen.getByText(/不模拟随机投掷、实测频率或有限样本估计/)).toBeInTheDocument();
  });

  it('进度只改变已累计的平方偏差项，不改变完整方差和标准差', () => {
    const { rerender } = render(<FairDieVarianceStandardDeviationAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('fair-die-variance-stage');
    expect(stage).toHaveAttribute('data-current-count', '0');
    expect(stage.querySelectorAll('g[data-completed="true"]')).toHaveLength(0);
    expect(screen.getByText('0/24 = 0 点数²')).toBeInTheDocument();
    rerender(<FairDieVarianceStandardDeviationAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-current-count', '3');
    expect(stage.querySelectorAll('g[data-completed="true"]')).toHaveLength(3);
    expect(screen.getByText('35/24 = 1.4583333333333333 点数²')).toBeInTheDocument();
    expect(screen.getByText(/σ = √\(35\/12\) ≈ 1\.7078/)).toBeInTheDocument();
  });
});
