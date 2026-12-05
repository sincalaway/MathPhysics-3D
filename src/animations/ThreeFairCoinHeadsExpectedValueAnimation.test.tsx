import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThreeFairCoinHeadsExpectedValueAnimation from './ThreeFairCoinHeadsExpectedValueAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('三次独立公平抛硬币正面次数期望动画', () => {
  it('展示四组概率、精确加权贡献和二项均值交叉核验', () => {
    render(<ThreeFairCoinHeadsExpectedValueAnimation {...props} progress={0} />);
    const stage = screen.getByTestId('three-coin-expectation-stage');
    expect(stage.querySelectorAll('g[data-expectation-heads]')).toHaveLength(4);
    expect(stage).toHaveAttribute('data-expected-value', '1.5');
    for (const [heads, favorableCount, probability, contribution] of [
      ['0', '1', '1/8', '0'],
      ['1', '3', '3/8', '3/8'],
      ['2', '3', '3/8', '3/4'],
      ['3', '1', '1/8', '3/8'],
    ]) {
      const group = stage.querySelector(`g[data-expectation-heads="${heads}"]`);
      expect(group).toHaveAttribute('data-favorable-count', favorableCount);
      expect(group).toHaveAttribute('data-probability', probability);
      expect(group).toHaveAttribute('data-expectation-contribution', contribution);
    }
    expect(stage.querySelector('svg')).toHaveAttribute('aria-label', expect.stringContaining('12/8=3/2=1.5 次'));
    expect(stage).toHaveTextContent('二项公式核对：μ=np=3 × 1/2 = 3/2');
  });

  it('按四个贡献推进累计值并在终点显示理论期望', () => {
    const { rerender } = render(<ThreeFairCoinHeadsExpectedValueAnimation {...props} progress={0.25} />);
    const stage = screen.getByTestId('three-coin-expectation-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '1');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '0');
    expect(stage).toHaveAttribute('data-current-heads-count', '1');

    rerender(<ThreeFairCoinHeadsExpectedValueAnimation {...props} progress={0.75} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '9');

    rerender(<ThreeFairCoinHeadsExpectedValueAnimation {...props} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '4');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '12');
    expect(stage).toHaveAttribute('data-current-heads-count', '3');
    expect(screen.getByTestId('three-coin-expectation-readout')).toHaveTextContent('最终 E(X) = 3/2 = 1.5');
  });

  it('将非有限进度安全归一到起点并说明期望不是单次结果', () => {
    render(<ThreeFairCoinHeadsExpectedValueAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('three-coin-expectation-stage')).toHaveAttribute('data-completed-contribution-count', '0');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('不是一次投掷中可能出现的正面数'));
    expect(screen.getByText(/不代表真实投币频率/)).toBeInTheDocument();
  });
});
