import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ArithmeticSequenceAnimation from './ArithmeticSequenceAnimation';
import ClassicalProbabilityComplementAnimation from './ClassicalProbabilityComplementAnimation';
import ClassicalProbabilityDieAnimation from './ClassicalProbabilityDieAnimation';
import ExponentialFunctionAnimation from './ExponentialFunctionAnimation';
import UnitCircleTrigAnimation from './UnitCircleTrigAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('阶段四高中数学专属动画', () => {
  it('单位圆按目标角和进度同步显示投影及正弦曲线坐标', () => {
    render(<UnitCircleTrigAnimation {...baseProps} params={{ angle: 90 }} />);
    expect(screen.getByRole('img', { name: /单位圆角度 90\.0 度，余弦 0\.000，正弦 1\.000/ })).toBeInTheDocument();
    expect(screen.getByText('cos θ = 0.000')).toBeInTheDocument();
    expect(screen.getByText('sin θ = 1.000')).toBeInTheDocument();
  });

  it('单位圆进度中点与目标角参数组合为当前演示角', () => {
    render(<UnitCircleTrigAnimation {...baseProps} progress={0.5} params={{ angle: 90 }} />);
    expect(screen.getByText('θ = 45.0°')).toBeInTheDocument();
    expect(screen.getByText('sin θ = 0.707')).toBeInTheDocument();
  });

  it('等差数列按参数计算每项、首末项配对与前 n 项和', () => {
    render(<ArithmeticSequenceAnimation {...baseProps} params={{ firstTerm: 3, difference: 2, termCount: 6 }} />);
    expect(screen.getByRole('img', { name: /6 项等差数列，首项 3，公差 2，第 6 项为 13，前 6 项和为 48/ })).toBeInTheDocument();
    expect(screen.getByText('a₆ = 3 + (6 − 1) × 2 = 13')).toBeInTheDocument();
    expect(screen.getByText('a₁ + a₆ = 3 + 13 = 16')).toBeInTheDocument();
    expect(screen.getByText('S₆ = 6 × (3 + 13) ÷ 2 = 48')).toBeInTheDocument();
  });

  it('奇数项进度能够定位中间项并保留求和公式', () => {
    render(<ArithmeticSequenceAnimation {...baseProps} progress={0.4} params={{ firstTerm: 2, difference: 3, termCount: 5 }} />);
    expect(screen.getByText('a₃ = 2 + (3 − 1) × 3 = 8')).toBeInTheDocument();
    expect(screen.getByText('S₅ = 5 × (2 + 14) ÷ 2 = 40')).toBeInTheDocument();
  });

  it('指数函数在增长与衰减底数和进度边界显示正确函数值与分类声明', () => {
    render(<ExponentialFunctionAnimation {...baseProps} params={{ base: 3 }} progress={1} />);
    expect(screen.getByRole('img', { name: /指数函数 y 等于 3 的 x 次方；当前 x 2，函数值 9/ })).toBeInTheDocument();
    expect(screen.getByText('x = 2，y = 3^2 = 9')).toBeInTheDocument();
    expect(screen.getByText('100% · 到达本演示区间右端 x = 2')).toBeInTheDocument();
    expect(screen.getByText(/一般定义要求 a > 0 且 a ≠ 1/)).toBeInTheDocument();
    const { rerender } = render(<ExponentialFunctionAnimation {...baseProps} params={{ base: 0.25 }} progress={0} />);
    expect(screen.getByRole('img', { name: /底数 0\.25 在 0 与 1 之间，图像严格递减/ })).toBeInTheDocument();
    expect(screen.getByText('x = -2，y = 0.25^-2 = 16')).toBeInTheDocument();
    rerender(<ExponentialFunctionAnimation {...baseProps} params={{ base: 0.5 }} progress={0.5} />);
    expect(screen.getByText('x = 0，y = 0.5^0 = 1')).toBeInTheDocument();
    expect(screen.getByText(/0 < a < 1，图像严格递减/)).toBeInTheDocument();
    rerender(<ExponentialFunctionAnimation {...baseProps} params={{ base: 4 }} progress={0.5} />);
    expect(screen.getByText('x = 0，y = 4^0 = 1')).toBeInTheDocument();
  });

  it('公平骰阈值事件同步显示六个样本结果与逐项浏览进度', () => {
    render(<ClassicalProbabilityDieAnimation {...baseProps} params={{ threshold: 4 }} progress={0.5} />);
    expect(screen.getByText('{4, 5, 6}')).toBeInTheDocument();
    expect(screen.getByText('3/6 = 1/2')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /当前进度正在核查结果 4/ })).toBeInTheDocument();
  });

  it('互补事件动画同时展示 A、Aᶜ、补概率公式和当前结果', () => {
    render(<ClassicalProbabilityComplementAnimation {...baseProps} params={{ threshold: 5 }} progress={0.5} />);
    expect(screen.getByText('{5, 6}')).toBeInTheDocument();
    expect(screen.getByText('{1, 2, 3, 4}')).toBeInTheDocument();
    expect(screen.getByText('2/6 = 1/3')).toBeInTheDocument();
    expect(screen.getByText('4/6 = 2/3')).toBeInTheDocument();
    expect(document.querySelectorAll('.complement-probability-readout')).toHaveLength(1);
    expect(document.querySelectorAll('.classical-probability-face[data-complement="true"]')).toHaveLength(4);
    expect(screen.getByRole('img', { name: /P\(A\^c\)=4\/6 = 2\/3，等于 1−P\(A\)/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /当前进度正在核查结果 4/ })).toBeInTheDocument();
  });
});
