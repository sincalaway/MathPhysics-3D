import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FairTwoDiceSumExpectedValueAnimation from './FairTwoDiceSumExpectedValueAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

const rawContributions = ['2/36', '6/36', '12/36', '20/36', '30/36', '42/36', '40/36', '36/36', '30/36', '22/36', '12/36'];
const reducedContributions = ['1/18', '1/6', '1/3', '5/9', '5/6', '7/6', '10/9', '1', '5/6', '11/18', '1/3'];

 describe('两枚公平六面骰点数和期望值专属动画', () => {
  it('显示36个有序结果、11项贡献及252/36=7终值', () => {
    render(<FairTwoDiceSumExpectedValueAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-two-dice-expected-stage');
    expect(stage.querySelectorAll('g[data-pair]')).toHaveLength(36);
    expect(stage.querySelectorAll('g[data-contribution-sum]')).toHaveLength(11);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '11');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '252');
    expect(stage).toHaveAttribute('data-final-expected-value', '7');
    expect(stage.querySelectorAll('g[data-contribution-sum][data-completed="true"]')).toHaveLength(11);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('总和252/36=7'));
    expect(screen.getByTestId('fair-two-dice-expected-readout')).toHaveTextContent('11/11 项');
    expect(screen.getByTestId('fair-two-dice-expected-readout')).toHaveTextContent('252/36 = 7 点');
  });

  it('逐项展示原始加权分子和约分贡献，和为252/36', () => {
    render(<FairTwoDiceSumExpectedValueAnimation {...baseProps} />);
    const stage = screen.getByTestId('fair-two-dice-expected-stage');
    const entries = Array.from(stage.querySelectorAll<SVGGElement>('g[data-contribution-sum]'));
    expect(entries.map((entry) => entry.getAttribute('data-raw-contribution'))).toEqual(rawContributions);
    expect(entries.map((entry) => entry.getAttribute('data-contribution'))).toEqual(reducedContributions);
    expect(entries.map((entry) => entry.getAttribute('data-cumulative-contribution'))).toEqual([
      '1/18', '2/9', '5/9', '10/9', '35/18', '28/9', '38/9', '47/9', '109/18', '20/3', '7',
    ]);
    expect(entries.find((entry) => entry.getAttribute('data-contribution-sum') === '7')).toHaveAttribute('data-contribution-numerator', '42');
  });

  it('播放进度依次累积，半程完成70/36，终点精确到252/36=7', () => {
    const { rerender } = render(<FairTwoDiceSumExpectedValueAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('fair-two-dice-expected-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '0');
    expect(stage).toHaveAttribute('data-current-sum', '2');
    expect(stage.querySelectorAll('g[data-pair][data-included="true"]')).toHaveLength(1);

    rerender(<FairTwoDiceSumExpectedValueAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '5');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '70');
    expect(stage).toHaveAttribute('data-current-sum', '7');
    expect(screen.getByTestId('fair-two-dice-expected-readout')).toHaveTextContent('70/36 = 35/18');
    expect(stage.querySelectorAll('g[data-contribution-sum][data-completed="true"]')).toHaveLength(5);

    rerender(<FairTwoDiceSumExpectedValueAnimation {...baseProps} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '11');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '252');
    expect(stage.querySelectorAll('g[data-pair][data-included="true"]')).toHaveLength(36);
    expect(screen.getByText(/全部完成为 252\/36 = 7 点/)).toBeInTheDocument();
  });

  it('提供文本化推导与可键盘聚焦的横向滚动区域', () => {
    render(<FairTwoDiceSumExpectedValueAnimation {...baseProps} progress={0} />);
    expect(screen.getByRole('region', { name: /使用左右方向键横向查看/ })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('s=7，概率1/6，贡献42/36=7/6'));
    expect(screen.getByText(/不代表每次投掷都会得到 7/)).toBeInTheDocument();
  });

  it('将非有限进度安全限制到动画起点', () => {
    const { rerender } = render(<FairTwoDiceSumExpectedValueAnimation {...baseProps} progress={Number.NaN} />);
    const stage = screen.getByTestId('fair-two-dice-expected-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-current-sum', '2');
    rerender(<FairTwoDiceSumExpectedValueAnimation {...baseProps} progress={Infinity} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    rerender(<FairTwoDiceSumExpectedValueAnimation {...baseProps} progress={-4} />);
    expect(stage).toHaveAttribute('data-current-sum', '2');
  });
});
