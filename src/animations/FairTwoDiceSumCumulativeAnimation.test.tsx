import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FairTwoDiceSumCumulativeAnimation from './FairTwoDiceSumCumulativeAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('两枚公平六面骰点数和累积分布专属动画', () => {
  it('显示36个有序结果、11个CDF跃迁点和完整阶梯函数', () => {
    render(<FairTwoDiceSumCumulativeAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-two-dice-cdf-stage');
    expect(stage.querySelectorAll('g[data-pair]')).toHaveLength(36);
    expect(stage.querySelectorAll('g[data-cdf-point]')).toHaveLength(11);
    expect(stage.querySelector('[data-testid="cdf-staircase-path"]')).toHaveAttribute('d', expect.stringContaining('M 326'));
    expect(stage).toHaveAttribute('data-completed-threshold-count', '11');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '36');
    expect(screen.getByRole('img', { name: /F\(x\)=P\(S≤x\)/ })).toBeInTheDocument();
    expect(screen.getByText(/x<2 时 F\(x\)=0；x≥12 时 F\(x\)=1/)).toBeInTheDocument();
  });

  it('在关键整数阈值显示正确累计计数、简分数和包含等号的实心点', () => {
    render(<FairTwoDiceSumCumulativeAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-two-dice-cdf-stage');
    expect(stage.querySelector('g[data-cdf-point="2"]')).toHaveAttribute('data-cumulative-count', '1');
    expect(stage.querySelector('g[data-cdf-point="2"]')).toHaveAttribute('data-probability', '1/36');
    expect(stage.querySelector('g[data-cdf-point="7"]')).toHaveAttribute('data-cumulative-count', '21');
    expect(stage.querySelector('g[data-cdf-point="7"]')).toHaveAttribute('data-probability', '7/12');
    expect(stage.querySelector('g[data-cdf-point="12"]')).toHaveAttribute('data-cumulative-count', '36');
    expect(stage.querySelectorAll('circle[data-open-before]')).toHaveLength(11);
    expect(stage.querySelectorAll('circle[data-closed-at]')).toHaveLength(11);
  });

  it('进度从最低和的跃迁逐项累计至全部36个结果', () => {
    const { rerender } = render(<FairTwoDiceSumCumulativeAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('fair-two-dice-cdf-stage');
    expect(stage).toHaveAttribute('data-completed-threshold-count', '0');
    expect(stage).toHaveAttribute('data-completed-outcome-count', '0');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '1');
    expect(screen.getByText('x = 2')).toBeInTheDocument();
    expect(screen.getByText('F(x) = 1/36')).toBeInTheDocument();

    rerender(<FairTwoDiceSumCumulativeAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-completed-threshold-count', '5');
    expect(stage).toHaveAttribute('data-completed-outcome-count', '15');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '21');
    expect(screen.getByText('x = 7')).toBeInTheDocument();
    expect(screen.getByText('F(x) = 7/12')).toBeInTheDocument();

    rerender(<FairTwoDiceSumCumulativeAnimation {...baseProps} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-threshold-count', '11');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '36');
    expect(stage.querySelectorAll('g[data-pair][data-included="true"]')).toHaveLength(36);
  });

  it('为SVG提供文本化定义、表值和键盘可达舞台', () => {
    render(<FairTwoDiceSumCumulativeAnimation {...baseProps} progress={0} />);
    expect(screen.getByRole('region', { name: /使用左右方向键横向查看/ })).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('F(6)=5/12 (15/36)'));
    expect(screen.getByText(/不模拟实际投掷或展示实测频率/)).toBeInTheDocument();
  });

  it('进度异常值保持在首个阈值而不越界', () => {
    const { rerender } = render(<FairTwoDiceSumCumulativeAnimation {...baseProps} progress={Number.NaN} />);
    const stage = screen.getByTestId('fair-two-dice-cdf-stage');
    expect(stage).toHaveAttribute('data-completed-threshold-count', '0');
    expect(stage).toHaveAttribute('data-current-cumulative-count', '1');
    rerender(<FairTwoDiceSumCumulativeAnimation {...baseProps} progress={Infinity} />);
    expect(stage).toHaveAttribute('data-completed-threshold-count', '0');
  });
});
