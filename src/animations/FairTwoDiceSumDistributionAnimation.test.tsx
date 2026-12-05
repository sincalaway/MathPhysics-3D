import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FairTwoDiceSumDistributionAnimation from './FairTwoDiceSumDistributionAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('两枚公平六面骰点数和分布专属动画', () => {
  it('同时展示36个有序结果格、11种点数和柱及其离散概率', () => {
    render(<FairTwoDiceSumDistributionAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-two-dice-sum-stage');
    expect(stage.querySelectorAll('g[data-pair]')).toHaveLength(36);
    expect(stage.querySelectorAll('g[data-distribution-sum]')).toHaveLength(11);
    expect(stage.querySelectorAll('g[data-completed="true"]')).toHaveLength(47);
    expect(screen.getByRole('img', { name: /36 个有序骰面结果各有概率 1\/36/ })).toBeInTheDocument();
    expect(stage.textContent).toContain('完整分布总和 = 36/36 = 1');
    expect(screen.getByText(/不模拟实际投掷或展示实测频率/)).toBeInTheDocument();
  });

  it('每根柱的计数与化简概率对应，并突出七点为峰值', () => {
    render(<FairTwoDiceSumDistributionAnimation {...baseProps} />);
    const seven = screen.getByTestId('fair-two-dice-sum-stage').querySelector('g[data-distribution-sum="7"]');
    expect(seven).toHaveAttribute('data-favorable-count', '6');
    expect(seven).toHaveAttribute('data-probability', '1/6');
    expect(screen.getByTestId('fair-two-dice-sum-stage').querySelector('g[data-distribution-sum="2"]')).toHaveAttribute('data-probability', '1/36');
    expect(screen.getByTestId('fair-two-dice-sum-stage').querySelector('g[data-distribution-sum="12"]')).toHaveAttribute('data-probability', '1/36');
  });

  it('进度从无已归类到完整分布只改变显示状态', () => {
    const { rerender } = render(<FairTwoDiceSumDistributionAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('fair-two-dice-sum-stage');
    expect(stage).toHaveAttribute('data-completed-count', '0');
    expect(stage).toHaveAttribute('data-completed-pair-count', '0');
    expect(stage.querySelectorAll('g[data-distribution-sum][data-completed="true"]')).toHaveLength(0);
    expect(screen.getByText('当前点数和')).toBeInTheDocument();
    expect(screen.getByText('X = 2')).toBeInTheDocument();

    rerender(<FairTwoDiceSumDistributionAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-completed-count', '5');
    expect(stage).toHaveAttribute('data-completed-pair-count', '15');
    expect(screen.getByText('X = 7')).toBeInTheDocument();

    rerender(<FairTwoDiceSumDistributionAnimation {...baseProps} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-count', '11');
    expect(stage).toHaveAttribute('data-completed-pair-count', '36');
    expect(stage.querySelectorAll('g[data-distribution-sum][data-completed="true"]')).toHaveLength(11);
  });

  it('为 SVG 提供文字化分布说明，进度数值不会越界', () => {
    const { rerender } = render(<FairTwoDiceSumDistributionAnimation {...baseProps} progress={Number.NaN} />);
    const stage = screen.getByTestId('fair-two-dice-sum-stage');
    expect(stage).toHaveAttribute('data-completed-count', '0');
    expect(screen.getByRole('region', { name: /使用左右方向键横向查看/ })).toBeInTheDocument();
    rerender(<FairTwoDiceSumDistributionAnimation {...baseProps} progress={Infinity} />);
    expect(stage).toHaveAttribute('data-completed-count', '0');
  });
});
