import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FairTwoDiceSumVarianceAnimation from './FairTwoDiceSumVarianceAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

const rawContributions = ['25/36', '32/36', '27/36', '16/36', '5/36', '0/36', '5/36', '16/36', '27/36', '32/36', '25/36'];
const reducedContributions = ['25/36', '8/9', '3/4', '4/9', '5/36', '0', '5/36', '4/9', '3/4', '8/9', '25/36'];

 describe('两枚公平六面骰点数和方差专属动画', () => {
  it('显示36个有序结果、11项贡献及210/36=35/6终值', () => {
    render(<FairTwoDiceSumVarianceAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-two-dice-variance-stage');
    expect(stage.querySelectorAll('g[data-pair]')).toHaveLength(36);
    expect(stage.querySelectorAll('g[data-contribution-sum]')).toHaveLength(11);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '11');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '210');
    expect(stage).toHaveAttribute('data-final-variance', String(35 / 6));
    expect(stage.getAttribute('data-final-standard-deviation')).toBe(String(Math.sqrt(35 / 6)));
    expect(stage.querySelectorAll('g[data-contribution-sum][data-completed="true"]')).toHaveLength(11);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('总和210/36=35/6'));
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('标准差√(35/6)'));
    expect(screen.getByTestId('fair-two-dice-variance-readout')).toHaveTextContent('210/36 = 35/6');
  });

  it('逐项展示精确原始贡献、约分贡献和累计贡献', () => {
    render(<FairTwoDiceSumVarianceAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-two-dice-variance-stage');
    const entries = Array.from(stage.querySelectorAll<SVGGElement>('g[data-contribution-sum]'));
    expect(entries.map((entry) => entry.getAttribute('data-raw-contribution'))).toEqual(rawContributions);
    expect(entries.map((entry) => entry.getAttribute('data-contribution'))).toEqual(reducedContributions);
    expect(entries.map((entry) => entry.getAttribute('data-contribution-numerator'))).toEqual(['25', '32', '27', '16', '5', '0', '5', '16', '27', '32', '25']);
    expect(entries.map((entry) => entry.getAttribute('data-cumulative-contribution'))).toEqual([
      '25/36', '19/12', '7/3', '25/9', '35/12', '35/12', '55/18', '7/2', '17/4', '185/36', '35/6',
    ]);
    expect(entries.find((entry) => entry.getAttribute('data-contribution-sum') === '7')).toHaveAttribute('data-contribution-numerator', '0');
    expect(entries.find((entry) => entry.getAttribute('data-contribution-sum') === '7')).toHaveAttribute('data-contribution', '0');
  });

  it('逐项累积并在s=7保留可区分的零贡献，终点包含全部36对', () => {
    const { rerender } = render(<FairTwoDiceSumVarianceAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('fair-two-dice-variance-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '0');
    expect(stage).toHaveAttribute('data-current-sum', '2');
    expect(stage.querySelectorAll('g[data-pair][data-included="true"]')).toHaveLength(1);

    rerender(<FairTwoDiceSumVarianceAnimation {...baseProps} progress={5 / 11} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '5');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '105');
    expect(stage).toHaveAttribute('data-current-sum', '7');
    expect(stage.querySelector('g[data-contribution-sum="7"]')).toHaveAttribute('data-current', 'true');
    expect(screen.getByTestId('fair-two-dice-variance-readout')).toHaveTextContent('105/36 = 35/12');

    rerender(<FairTwoDiceSumVarianceAnimation {...baseProps} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '11');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '210');
    expect(stage.querySelectorAll('g[data-pair][data-included="true"]')).toHaveLength(36);
    expect(screen.getByText(/标准差 = √\(35\/6\)/)).toBeInTheDocument();
  });

  it('提供矩阵、平方单位、理论期望和可键盘聚焦横向滚动区域的无障碍文字', () => {
    render(<FairTwoDiceSumVarianceAnimation {...baseProps} progress={0} />);
    expect(screen.getByRole('region', { name: /使用左右方向键横向查看/ })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('s=7，偏差0，平方0，概率1/6，贡献0/36=0'));
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('平方单位'));
    expect(screen.getByText(/理论方差与理论标准差/)).toBeInTheDocument();
  });

  it('将非有限进度和端点外进度安全限制到合法范围', () => {
    const { rerender } = render(<FairTwoDiceSumVarianceAnimation {...baseProps} progress={Number.NaN} />);
    const stage = screen.getByTestId('fair-two-dice-variance-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-current-sum', '2');
    rerender(<FairTwoDiceSumVarianceAnimation {...baseProps} progress={Infinity} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    rerender(<FairTwoDiceSumVarianceAnimation {...baseProps} progress={-4} />);
    expect(stage).toHaveAttribute('data-current-sum', '2');
    rerender(<FairTwoDiceSumVarianceAnimation {...baseProps} progress={4} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '11');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '210');
  });
});
