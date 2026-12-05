import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThreeFairCoinHeadsVarianceAnimation from './ThreeFairCoinHeadsVarianceAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('三次公平抛硬币正面次数方差与标准差专属动画', () => {
  it('显示八个有序序列并按 1、3、3、1 分组', () => {
    render(<ThreeFairCoinHeadsVarianceAnimation {...props} progress={1} />);
    const stage = screen.getByTestId('three-fair-coin-variance-stage');
    expect(stage.querySelectorAll('g[data-variance-heads]')).toHaveLength(4);
    expect(stage.querySelectorAll('g[data-coin-outcome]')).toHaveLength(8);
    expect(['0', '1', '2', '3'].map((heads) => stage.querySelector(`g[data-variance-heads="${heads}"]`)?.getAttribute('data-favorable-count'))).toEqual(['1', '3', '3', '1']);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('固定 n=3、p=1/2'));
  });

  it('显示对称的概率与平方离差贡献，并将理论均值标在 X=1 与 X=2 之间', () => {
    render(<ThreeFairCoinHeadsVarianceAnimation {...props} progress={1} />);
    const stage = screen.getByTestId('three-fair-coin-variance-stage');
    expect(['0', '1', '2', '3'].map((heads) => {
      const group = stage.querySelector(`g[data-variance-heads="${heads}"]`);
      return [group?.getAttribute('data-probability'), group?.getAttribute('data-raw-variance-contribution')];
    })).toEqual([['1/8', '9/32'], ['3/8', '3/32'], ['3/8', '3/32'], ['1/8', '9/32']]);
    expect(stage).toHaveTextContent('理论均值 E(X)=3/2=1.5（非单次取值）');
    expect(screen.getByTestId('three-fair-coin-variance-readout')).toHaveTextContent('Var(X) = 24/32 = 3/4 = 0.75');
    expect(screen.getByTestId('three-fair-coin-variance-readout')).toHaveTextContent('√(3/4) = √3/2 ≈ 0.8660');
  });

  it('进度端点和中点逐项累计方差贡献且结果保持固定', () => {
    const { rerender } = render(<ThreeFairCoinHeadsVarianceAnimation {...props} progress={0} />);
    const stage = screen.getByTestId('three-fair-coin-variance-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '0');
    rerender(<ThreeFairCoinHeadsVarianceAnimation {...props} progress={0.5} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '2');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '12');
    expect(stage).toHaveAttribute('data-current-heads-count', '2');
    rerender(<ThreeFairCoinHeadsVarianceAnimation {...props} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '4');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '24');
    expect(stage).toHaveAttribute('data-final-variance', '0.75');
    expect(stage).toHaveAttribute('data-final-standard-deviation', String(Math.sqrt(0.75)));
  });

  it('辅助技术说明理论分布、二项公式核验和标准差不是单次结果', () => {
    render(<ThreeFairCoinHeadsVarianceAnimation {...props} progress={0.4} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('3×1/2×1/2=3/4'));
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('标准差不是单次结果'));
    expect(screen.getByRole('region')).toHaveAttribute('tabIndex', '0');
  });
});
