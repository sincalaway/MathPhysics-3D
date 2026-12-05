import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FairDieExpectedValueAnimation from './FairDieExpectedValueAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('公平六面骰期望值专属动画', () => {
  it('显示六个等概率结果、逐项加权贡献与期望 3.5', () => {
    render(<FairDieExpectedValueAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-die-expected-stage');
    expect(stage.querySelectorAll('g[data-outcome]')).toHaveLength(6);
    expect(stage.querySelectorAll('g[data-completed="true"]')).toHaveLength(6);
    expect(screen.getByRole('img', { name: /完整期望为 21\/6 = 3\.5；3\.5 不是单次可能点数/ })).toBeInTheDocument();
    expect(screen.getByText('E(X) = 21/6 = 3.5')).toBeInTheDocument();
    expect(screen.getByText('完整期望：E(X) = 1/6 + 2/6 + 3/6 + 4/6 + 5/6 + 6/6 = 21/6 = 3.5')).toBeInTheDocument();
    expect(screen.getByText(/理论长期平均/)).toBeInTheDocument();
    expect(screen.getByText(/不模拟真实投掷或展示实测频率/)).toBeInTheDocument();
  });

  it('进度从未累计到六项只改变部分和状态，不改变理论期望', () => {
    const { rerender } = render(<FairDieExpectedValueAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('fair-die-expected-stage');
    expect(stage).toHaveAttribute('data-current-count', '0');
    expect(stage.querySelectorAll('g[data-completed="true"]')).toHaveLength(0);
    expect(screen.getByText('当前部分和 0/6 = 0')).toBeInTheDocument();

    rerender(<FairDieExpectedValueAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-current-count', '3');
    expect(stage.querySelectorAll('g[data-completed="true"]')).toHaveLength(3);
    expect(screen.getByText('当前部分和 6/6 = 1')).toBeInTheDocument();
    expect(screen.getByText('E(X) = 21/6 = 3.5')).toBeInTheDocument();

    rerender(<FairDieExpectedValueAnimation {...baseProps} progress={1} />);
    expect(stage).toHaveAttribute('data-current-count', '6');
    expect(stage.querySelectorAll('g[data-completed="true"]')).toHaveLength(6);
    expect(screen.getByText('当前部分和 21/6 = 3.5')).toBeInTheDocument();
  });
});
